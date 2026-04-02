import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { VocabProvider } from './context/VocabContext'
import { Layout } from './components/Layout'
import { MainLanding } from './pages/MainLanding'
import { Step1Textbook } from './pages/Step1Textbook'
import { Step2Build } from './pages/Step2Build'
import { Step3Exam } from './pages/Step3Exam'

export default function App() {
  return (
    <BrowserRouter>
      <VocabProvider>
        <Routes>
          <Route path="/" element={<MainLanding />} />
          <Route
            path="/step1"
            element={
              <Layout>
                <Step1Textbook />
              </Layout>
            }
          />
          <Route
            path="/build"
            element={
              <Layout>
                <Step2Build />
              </Layout>
            }
          />
          <Route
            path="/exam"
            element={
              <Layout>
                <Step3Exam />
              </Layout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </VocabProvider>
    </BrowserRouter>
  )
}
