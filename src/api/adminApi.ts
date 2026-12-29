import { apiClient } from './apiClient'

export interface AdminModuleItem {
  id: number
  course_id: number
  level_id: number
  module_code: string
  title: string
  topic: string
  order_index: number
  status: 'draft' | 'published' | 'archived'
  lesson_count: number
}

export interface AdminLessonItem {
  id: number
  module_id: number
  lesson_name: string
  lesson_objective: string
  grammar_notes: string
  order_index: number
}

export interface CreateModuleInput {
  course_id: number
  level_id: number
  module_code: string
  title: string
  topic: string
  description: string
  learning_objectives: string
  order_index: number
  prerequisite_module_id: number | null
  status: 'draft'
}

export interface CreateLessonInput {
  module_id: number
  lesson_name: string
  lesson_objective?: string
  grammar_notes?: string
  order_index?: number
}

export interface CreateVocabularyInput {
  lesson_id?: number
  word: string
  translation: string
  pronunciation?: string
  part_of_speech?: string
  definition?: string
  example_sentence?: string
  example_translation?: string
  order_index?: number
}

export interface CreateExerciseInput {
  lesson_id: number
  vocabulary_id: number
  question_type: 'mcq_meaning' | 'typing'
  prompt: string
  correct_answer: string
  explanation?: string
  order_index?: number
  options?: { text: string; is_correct: number }[]
}

export const adminApi = {
  listModules: () => apiClient<{ modules: AdminModuleItem[] }>('/admin/modules'),
  getLessons: (moduleId: number) => apiClient<{ lessons: AdminLessonItem[] }>(`/admin/modules/${moduleId}/lessons`),
  createModule: (input: CreateModuleInput) => apiClient<{ id: number; message: string }>('/admin/modules', { method: 'POST', body: input }),
  createLesson: (input: CreateLessonInput) => apiClient<{ id: number; message: string }>('/admin/lessons', { method: 'POST', body: input }),
  createVocabulary: (input: CreateVocabularyInput) => apiClient<{ id: number; message: string }>('/admin/vocabularies', { method: 'POST', body: input }),
  createExercise: (input: CreateExerciseInput) => apiClient<{ id: number; message: string }>('/admin/exercises', { method: 'POST', body: input }),
  publishModule: (id: number) => apiClient<{ id: number; status: 'published'; message: string }>(`/admin/modules/${id}/publish`, { method: 'PUT' }),
}

export interface ModuleDetailAdmin extends CreateModuleInput {
  id: number
  estimated_duration_minutes: number
  status: 'draft' | 'published' | 'archived'
}

export interface LessonAdmin {
  id: number
  module_id: number
  lesson_name: string
  lesson_objective: string
  grammar_notes: string | null
  order_index: number
}

export interface DashboardMetrics {
  total_users: number
  published_modules: number
  draft_modules: number
  archived_modules: number
}

export interface ApiMessage<T = { id: number }> {
  id: number
  message: string
}


// ADMIN API


export const adminApi = {
  // Dashboard
  dashboard: () => apiClient<DashboardMetrics>('/admin/dashboard'),

  // Modules
  listModules: () => apiClient<ModuleAdmin[]>('/admin/modules'),
  showModule: (id: number) => apiClient<ModuleDetailAdmin>(`/admin/modules/${id}`),
  createModule: (input: CreateModuleInput) =>
    apiClient<ApiMessage>('/admin/modules', { method: 'POST', body: input }),
  updateModule: (id: number, input: Partial<CreateModuleInput>) =>
    apiClient<ApiMessage>(`/admin/modules/${id}`, { method: 'PUT', body: input }),
  publishModule: (id: number) =>
    apiClient<ApiMessage>(`/admin/modules/${id}/publish`, { method: 'PUT' }),
  unpublishModule: (id: number) =>
    apiClient<ApiMessage>(`/admin/modules/${id}/draft`, { method: 'PUT' }),
  deleteModule: (id: number) =>
    apiClient<ApiMessage>(`/admin/modules/${id}`, { method: 'DELETE' }),

  // Lessons
  listLessons: (moduleId: number) =>
    apiClient<LessonAdmin[]>(`/admin/modules/${moduleId}/lessons`),
  createLesson: (input: Omit<LessonAdmin, 'id'>) =>
    apiClient<ApiMessage>('/admin/lessons', { method: 'POST', body: input }),
  updateLesson: (id: number, input: Partial<LessonAdmin>) =>
    apiClient<ApiMessage>(`/admin/lessons/${id}`, { method: 'PUT', body: input }),
  deleteLesson: (id: number) =>
    apiClient<ApiMessage>(`/admin/lessons/${id}`, { method: 'DELETE' }),
}