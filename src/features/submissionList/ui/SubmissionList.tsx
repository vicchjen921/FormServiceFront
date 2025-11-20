import React, { useEffect, useState } from 'react'
import { Input, Button, Container, List, Item, Meta, Key} from '@/features/submissionList/ui/parts'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setQuery, setAll } from '@/entities/submission/model/slice'
import { fetchAll, search } from '@/entities/submission/api/submissionApi'

export default function SubmissionList() {
  const dispatch = useAppDispatch()
  const query = useAppSelector(s => s.submission.query)
  const items = useAppSelector(s => s.submission.items)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadAll()
    function onSubmitted() {
      setTimeout(loadAll, 250)
    }
    window.addEventListener('form-submitted', onSubmitted as EventListener)
    return () => window.removeEventListener('form-submitted', onSubmitted as EventListener)
  }, [])

  async function loadAll() {
    setLoading(true)
    const data = await fetchAll()
    dispatch(setAll(data))
    setLoading(false)
  }

  async function doSearch(q?: string) {
    setLoading(true)
    const result = q ? await search(q) : await fetchAll()
    dispatch(setAll(result))
    setLoading(false)
  }

  const filtered = items 

  return (
    <Container>
      <div style={{ display: 'flex', gap: 8 }}>
        <Input placeholder="Search across submissions (name, email, message...)" value={query} onChange={e => dispatch(setQuery(e.target.value))} />
        <Button onClick={() => doSearch(query)}>Search</Button>
      </div>

      {loading && <div style={{ color: '#6b7280' }}>Loading...</div>}

      <List>
        {filtered.length === 0 && !loading && <div style={{ color: '#6b7280' }}>No submissions yet</div>}
        {filtered.map(s => (
          <Item key={s.id}>
            <Meta><Key>{s.formName}</Key> • {new Date(s.submittedAt).toLocaleString()}</Meta>
            <div>
              {Object.entries(s.fields).map(([k, v]) => (
                <div key={k}><strong>{k}</strong>: {String(v)}</div>
              ))}
            </div>
          </Item>
        ))}
      </List>
    </Container>
  )
}