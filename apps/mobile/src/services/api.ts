const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)
  ?.replace(/\/+$/, '')

function getApiOrigin() {
  if (!API_BASE_URL) {
    throw new Error('API_BASE_URL is not configured.')
  }

  return new URL(API_BASE_URL).origin
}

export function getApiAssetUrl(path: string): string {
  if (!path) return ''

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  return new URL(path, getApiOrigin()).toString()
}

export interface Category {
  _id: string
  slug: string
  nameOromo: string
  nameArabic?: string
}

export interface FatwaCategory {
  nameOromo: string
  nameArabic: string
  slug: string
}

export interface Fatwa {
  number: number
  slug: string
  titleOromo: string
  titleArabic: string
  questionOromo: string
  answerOromo: string
  youtubeUrl: string
  category: FatwaCategory | null
  publishedAt: string | null
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface SheikhAbout {
  nameOromo: string
  nameArabic: string
  photoUrl: string
  biographyOromo: string
  biographyArabic: string
  education: string[]
  works: string[]
  timeline: Array<
    | string
    | {
        year?: string
        text: string
      }
  >
}

export interface AboutVideo {
  title: string
  description: string
  youtubeUrl: string
}

export interface Program {
  titleOromo: string
  slug: string
  descriptionOromo: string
  episodeCount: number
}

export interface ProgramEpisode {
  number: number
  titleOromo: string
}

export interface ProgramDetails {
  program: {
    titleOromo: string
    slug: string
    descriptionOromo: string
  }
  episodes: ProgramEpisode[]
}

export interface EpisodeDetails {
  program: {
    titleOromo: string
    slug: string
  }
  episode: {
    number: number
    titleOromo: string
    youtubeId: string
    youtubeUrl: string
  }
  previous: ProgramEpisode | null
  next: ProgramEpisode | null
  totalEpisodes: number
  episodes: ProgramEpisode[]
}

interface CategoriesResponse {
  categories: Category[]
}

interface FatwasResponse {
  fatwas: Fatwa[]
  pagination: Pagination
}

async function readResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || `Request failed: ${response.status}`)
  }

  return data as T
}

async function apiRequest<T>(endpoint: string): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('API_BASE_URL is not configured.')
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`)
  return readResponse<T>(response)
}

export async function getCategories(): Promise<Category[]> {
  const data = await apiRequest<CategoriesResponse>('/categories')
  return data.categories
}

export async function getFatwas(
  page = 1,
  limit = 10,
  category?: string,
  search?: string,
): Promise<FatwasResponse> {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))

  if (category) params.set('category', category)
  if (search) params.set('q', search)

  return apiRequest<FatwasResponse>(`/fatwas?${params.toString()}`)
}

export async function getFatwaBySlug(slug: string): Promise<Fatwa> {
  const data = await apiRequest<{ fatwa: Fatwa }>(
    `/fatwas/${encodeURIComponent(slug)}`,
  )

  return data.fatwa
}

export async function getAbout(): Promise<{
  about: SheikhAbout
  videos: AboutVideo[]
}> {
  return apiRequest('/about')
}

export async function getPrograms(): Promise<Program[]> {
  const data = await apiRequest<{ programs: Program[] }>('/programs')
  return data.programs
}

export async function getProgram(slug: string): Promise<ProgramDetails> {
  return apiRequest(`/programs/${encodeURIComponent(slug)}`)
}

export async function getEpisode(
  slug: string,
  number: number,
): Promise<EpisodeDetails> {
  return apiRequest(
    `/programs/${encodeURIComponent(slug)}/${number}`,
  )
}

export interface QuestionSubmission {
  question?: string
  email: string
  notify: boolean
  website: string
}

export async function submitTextQuestion(
  question: QuestionSubmission,
): Promise<void> {
  const response = await fetch(`${getApiOrigin()}/api/questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(question),
  })

  await readResponse(response)
}

export async function submitVoiceQuestion(
  audio: Blob,
  seconds: number,
  email: string,
  notify: boolean,
  website: string,
): Promise<void> {
  const body = new FormData()

  const extension = audio.type.includes('ogg')
    ? 'ogg'
    : audio.type.includes('mp4')
      ? 'mp4'
      : 'webm'

  body.append('audio', audio, `question.${extension}`)
  body.append('seconds', String(seconds))
  body.append('email', email)
  body.append('notify', String(notify))
  body.append('website', website)

  const response = await fetch(
    `${getApiOrigin()}/api/questions/voice`,
    {
      method: 'POST',
      body,
    },
  )

  await readResponse(response)
}
