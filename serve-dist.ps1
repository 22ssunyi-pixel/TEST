param(
  [int]$Port = 4173,
  [string]$Root = "dist"
)

$ErrorActionPreference = "Stop"

$rootPath = Resolve-Path -Path $Root
$listener = [System.Net.HttpListener]::new()
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "Serving '$rootPath' at $prefix"
Write-Host "Press Ctrl+C to stop."

$contentTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif"  = "image/gif"
  ".ico"  = "image/x-icon"
  ".woff" = "font/woff"
  ".woff2" = "font/woff2"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrWhiteSpace($reqPath)) {
        $reqPath = "index.html"
      }

      $relative = $reqPath -replace '/', [System.IO.Path]::DirectorySeparatorChar
      $candidate = Join-Path $rootPath $relative

      if ((Test-Path $candidate) -and (Get-Item $candidate).PSIsContainer) {
        $candidate = Join-Path $candidate "index.html"
      }

      if (-not (Test-Path $candidate)) {
        # SPA fallback
        $candidate = Join-Path $rootPath "index.html"
      }

      $ext = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
      $mime = if ($contentTypes.ContainsKey($ext)) { $contentTypes[$ext] } else { "application/octet-stream" }

      $bytes = [System.IO.File]::ReadAllBytes($candidate)
      $ctx.Response.StatusCode = 200
      $ctx.Response.ContentType = $mime
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      $ctx.Response.OutputStream.Close()
    }
    catch {
      $ctx.Response.StatusCode = 500
      $msg = [System.Text.Encoding]::UTF8.GetBytes("Internal Server Error")
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
      $ctx.Response.OutputStream.Close()
    }
  }
}
finally {
  $listener.Stop()
  $listener.Close()
}
