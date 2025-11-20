import styled, { css } from 'styled-components';


export const Form = styled.form`
  display: grid;
  gap: 12px;
`

export const Row = styled.div`
  display:flex;
  gap:12px;
  align-items:center;
`

export const TextArea = styled.textarea<{ hasError?: boolean }>`
  padding:10px 12px;
  border-radius:8px;
  border:1px solid ${p => (p.hasError ? '#ef4444' : '#d1d5db')};
  min-height:100px;
  font-size:14px;
  resize:vertical;
`

export const Small = styled.div`
  font-size:12px;
  color:#6b7280;
  margin-top:6px;
`
