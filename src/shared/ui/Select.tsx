import React from 'react'
import styled from 'styled-components'

const Wrapper = styled.div`margin-bottom: 12px;`
const Label = styled.label`display:block; font-size:14px; color:#374151; margin-bottom:6px;`
const SelectEl = styled.select<{ hasError?: boolean }>`
  width:100%;
  padding:10px 12px;
  border-radius:8px;
  border:1px solid ${p => (p.hasError ? '#ef4444' : '#d1d5db')};
  font-size:14px;
`
const Error = styled.div`color:#ef4444; font-size:12px; margin-top:6px;`

type Props = {
  label?: string
  value: string
  options: string[]
  onChange: (v: string) => void
  hasError?: boolean
  error?: string
}

export default function Select({ label, value, options, onChange, hasError, error }: Props) {
  return (
    <Wrapper>
      {label && <Label>{label}</Label>}
      <SelectEl value={value} onChange={e => onChange(e.target.value)} hasError={hasError}>
        <option value="">-- choose --</option>
        {options.map(opt => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </SelectEl>
      {error && <Error>{error}</Error>}
    </Wrapper>
  )
}