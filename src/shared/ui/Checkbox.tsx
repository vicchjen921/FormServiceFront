import React from 'react'
import styled from 'styled-components'

const Wrapper = styled.label`
  display:flex;
  gap:8px;
  align-items:center;
  font-size:14px;
  margin-bottom:12px;
  color:#374151;
`
const Error = styled.div`color:#ef4444; font-size:12px; margin-top:6px;`

type Props = {
  label?: string
  checked: boolean
  onChange: (v: boolean) => void
  error?: string
}

export default function Checkbox({ label, checked, onChange, error }: Props) {
  return (
    <div>
      <Wrapper>
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <span>{label}</span>
      </Wrapper>
      {error && <Error>{error}</Error>}
    </div>
  )
}