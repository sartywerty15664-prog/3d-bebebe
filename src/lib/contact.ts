export interface ContactPayload {
  name: string
  phone: string
  email: string
  message: string
  consent: boolean
}

export async function submitContactRequest(payload: ContactPayload): Promise<{ ok: true; demo: true }> {
  // INTEGRATION POINT
  // Replace this demo stub with a real request, for example:
  //
  // const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload),
  // })
  // if (!response.ok) throw new Error(`Contact request failed: ${response.status}`)
  // return response.json()
  //
  // Never send API keys, tokens or passwords from the browser.
  await new Promise((resolve) => setTimeout(resolve, 900))
  return { ok: true, demo: true }
}