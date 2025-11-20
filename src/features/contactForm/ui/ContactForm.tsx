import React, { useState } from 'react'
import Input from '@/shared/ui/Input'
import Select from '@/shared/ui/Select'
import Checkbox from '@/shared/ui/Checkbox'
import Button from '@/shared/ui/Button'
import { validate } from '../model/validation'
import { useAppDispatch } from '@/app/hooks'
import { addSubmission } from '@/entities/submission/model/slice'
import { submitForm } from '@/entities/submission/api/submissionApi'
import { Form, Row, TextArea, Small} from './parts'

export default function ContactForm() {
  const dispatch = useAppDispatch()
  const [fields, setFields] = useState({
    name: '',
    email: '',
    subject: '',
    birthDate: '',
    gender: '',
    acceptTerms: false,
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  function handleChange<K extends keyof typeof fields>(k: K, v: typeof fields[K]) {
    setFields(prev => ({ ...prev, [k]: v }))
    setErrors(prev => ({ ...prev, [k]: undefined }))
    setSuccess(null)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    try {
      const saved = await submitForm(fields)
      dispatch(addSubmission(saved))
      setSuccess('Submitted successfully')
      setFields({ name: '', email: '', subject: '', birthDate: '', gender: '', acceptTerms: false, message: '' })
      // notify list
      window.dispatchEvent(new CustomEvent('form-submitted', { detail: saved.id }))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form onSubmit={onSubmit}>
      <Input label="Full name" value={fields.name} onChange={v => handleChange('name', v)} error={errors.name} />
      <Input label="Email" type="email" value={fields.email} onChange={v => handleChange('email', v)} error={errors.email} />
      <Select label="Subject" options={['Support', 'Sales', 'Feedback']} value={fields.subject} onChange={v => handleChange('subject', v)} error={errors.subject} />
      <Row>
        <Input label="Birth date" type="date" value={fields.birthDate} onChange={v => handleChange('birthDate', v)} error={errors.birthDate} />
        <Select label="Gender" options={['Male', 'Female', 'Other']} value={fields.gender} onChange={v => handleChange('gender', v)} error={errors.gender} />
      </Row>
      <div>
        <label style={{ display: 'block', marginBottom: 6, color: '#374151', fontSize: 14 }}>Message</label>
        <TextArea hasError={!!errors.message} value={fields.message} onChange={e => handleChange('message', e.target.value)} />
        {errors.message && <div style={{ color: '#ef4444', fontSize: 12, marginTop: 6 }}>{errors.message}</div>}
      </div>
      <Checkbox label="I accept the terms" checked={fields.acceptTerms} onChange={v => handleChange('acceptTerms', v)} error={errors.acceptTerms} />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send'}</Button>
        {success && <Small style={{ color: '#065f46' }}>{success}</Small>}
      </div>
    </Form>
  )
}