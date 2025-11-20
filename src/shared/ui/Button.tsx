import React from 'react'
import styled from 'styled-components'

const Btn = styled.button<{ variant?: 'primary' | 'accent' }>`
  padding:10px 14px;
  border-radius:8px;
  border: none;
  color: white;
  background: ${p => (p.variant === 'accent' ? '#2563eb' : '#0ea5a4')};
  cursor: pointer;
  font-weight:600;
`

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'accent' }

export default function Button({ children, variant = 'primary', ...rest }: Props) {
  return (
    <Btn variant={variant} {...rest}>
      {children}
    </Btn>
  )
}