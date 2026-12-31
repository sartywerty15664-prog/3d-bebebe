export interface ContactPayload {
  name: string
  phone: string
  email: string
  message: string
  consent: boolean
}

export interface ContactResult {
  ok: true
  delivered: boolean
}

const STORAGE_KEY = 'arbalit-dv-contact-requests'

export async function submitContactRequest(payload: ContactPayload): Promise<ContactResult> {
  // Обращение сохраняется в браузере пользователя, пока на сайте не подключена
  // серверная отправка заявок. После подключения API эту функцию нужно заменить
  // на реальный HTTP-запрос.
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : []
    const requests = Array.isArray(parsed) ? parsed : []
    requests.push({ ...payload, createdAt: new Date().toISOString() })
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
  } catch {
    // Если хранилище недоступно, обращение всё равно остаётся введённым в форме.
  }

  await new Promise((resolve) => window.setTimeout(resolve, 500))
  return { ok: true, delivered: false }
}
