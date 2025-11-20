import { Submission } from '../model/types'
import { API_BASE_URL } from '@/shared/config/api'

export async function submitForm(fields: Record<string, any>): Promise<Submission> {
  const res = await fetch(`${API_BASE_URL}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ formName: 'Contact', fields })
  })

  if (!res.ok) throw new Error(await res.text())
  const data = await res.json()

  return {
    id: data.Id,
    formName: data.FormName,
    submittedAt: data.SubmittedAt,
    fields: JSON.parse(data.Data ?? data.DataJson ?? '{}')
  }
}

export async function fetchAll(): Promise<Submission[]> {
  const res = await fetch(`${API_BASE_URL}`)
  if (!res.ok) throw new Error(await res.text())
  const data = await res.json()

  return data.map((d: any) => ({
    id: d.Id,
    formName: d.FormName,
    submittedAt: d.SubmittedAt,
    fields: JSON.parse(d.Data ?? d.DataJson ?? '{}')
  }))
}

export async function search(query: string): Promise<Submission[]> {
  const res = await fetch(`${API_BASE_URL}/search?keyword=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error(await res.text())
  const data = await res.json()

  return data.map((d: any) => ({
    id: d.Id,
    formName: d.FormName,
    submittedAt: d.SubmittedAt,
    fields: JSON.parse(d.Data ?? d.DataJson ?? '{}')
  }))
}