import styled, { css } from 'styled-components';

export const Button = styled.button`
  background: #2563eb;
  color: #fff;
  padding: 8px 10px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
`
export const Input = styled.input`
  flex: 1;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
`

export const Container = styled.div`
  display:flex; 
  flex-direction:column; 
  gap:12px;
`

export const List = styled.div`
  display:grid; 
  gap:10px; 
  max-height:480px; 
  overflow:auto;
`

export const Item = styled.div`
  background:#fff; 
  border-radius:8px; 
  padding:10px; 
  border:1px solid #e6e9ef;
`

export const Meta = styled.div`
  font-size:12px; 
  color:#6b7280; 
  margin-bottom:8px;
`

export const Key = styled.span`
  font-weight:600; 
  color:#111827;
`