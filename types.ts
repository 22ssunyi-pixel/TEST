export type CategoryTab =
  | 'ne'
  | 'all'
  | 'elt'
  | 'elementary'
  | 'middle'
  | 'high'
  | 'suneung'
  | 'mine'

export type SortOption = 'latest' | 'recommended' | 'popular'

export type WordFilterMode = 'all' | 'lemma_only' | 'derivative_only'

export type QuestionType =
  | 'meaning_ko'
  | 'word_en'
  | 'sentence'
  | 'listening'
  | 'derivative'
  | 'syn_ant'
  | 'definition_en'

export const QUESTION_TYPES_ORDER: QuestionType[] = [
  'meaning_ko',
  'word_en',
  'sentence',
  'listening',
  'derivative',
  'syn_ant',
  'definition_en',
]

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  meaning_ko: '우리말 뜻 쓰기',
  word_en: '영어 단어쓰기',
  sentence: '문장 완성하기',
  listening: '음원 듣고 쓰기',
  derivative: '파생어 쓰기',
  syn_ant: '유/반의어 쓰기',
  definition_en: '영영풀이 보고 쓰기',
}

export type UnitSelectionMode = 'individual' | 'range'

export interface VocabWord {
  id: string
  unitId: string
  lemma: string
  meaning: string
  isDerivative: boolean
  sentence?: string
  derivativeForm?: string
  synonym?: string
  antonym?: string
  enDef?: string
  availableTypes: QuestionType[]
}

export interface Unit {
  id: string
  title: string
  order: number
}

export type TextbookCategory = Exclude<CategoryTab, 'mine' | 'all'>

export interface Textbook {
  id: string
  name: string
  keywords: string[]
  category: TextbookCategory
  coverHue: number
  isNERecommended?: boolean
  popularity: number
  updatedAt: string
  units: Unit[]
  words: VocabWord[]
}

export interface RecentExam {
  id: string
  createdAt: string
  textbookId: string
  textbookName: string
  examTitle: string
  questionCount: number
  step2Snapshot: Step2Snapshot
  step3Snapshot: Step3Snapshot
}

export interface Step2Snapshot {
  selectedUnitIds: string[]
  /** 媛쒕퀎 ?좏깮 / ?곗냽(踰붿쐞) ?좏깮 */
  unitSelectionMode: UnitSelectionMode
  wordFilter: WordFilterMode
  targetQuestionCount: number
  /** 균등 분배 실행 여부 (수동 보정 시 목표 수량 비교에 사용) */
  autoDistributed: boolean
  /** ?곸뼱 ?⑥뼱 ?곌린: 二쇱슂 ?삳쭔 異쒖젣 */
  wordEnPrimaryMeaningOnly: boolean
  assignments: Record<string, QuestionType>
}

export function normalizeStep2Snapshot(
  s: Partial<Step2Snapshot> | Step2Snapshot,
): Step2Snapshot {
  return {
    selectedUnitIds: s.selectedUnitIds ?? [],
    unitSelectionMode: s.unitSelectionMode ?? 'individual',
    wordFilter: s.wordFilter ?? 'all',
    targetQuestionCount:
      typeof s.targetQuestionCount === 'number' && Number.isFinite(s.targetQuestionCount)
        ? Math.max(0, Math.floor(s.targetQuestionCount))
        : 0,
    autoDistributed: s.autoDistributed ?? false,
    wordEnPrimaryMeaningOnly: s.wordEnPrimaryMeaningOnly ?? false,
    assignments: s.assignments ?? {},
  }
}

export interface Step3Snapshot {
  academyName: string
  examTitle: string
  viewMode: 'exam' | 'answers_only' | 'exam_with_answers'
  columns: 1 | 2
  fontSize: 'sm' | 'md' | 'lg'
  lineHeight: 'tight' | 'normal' | 'relaxed'
  spellingFirstLetter: boolean
}

export const defaultStep3Snapshot = (): Step3Snapshot => ({
  academyName: '',
  examTitle: '',
  viewMode: 'exam',
  columns: 1,
  fontSize: 'md',
  lineHeight: 'normal',
  spellingFirstLetter: false,
})




