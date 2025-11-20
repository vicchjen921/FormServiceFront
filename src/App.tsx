import React from 'react'
import HomePage from './pages/HomePage'
import styled from 'styled-components'

const AppRoot = styled.div`
  min-height: 100vh;
  background: #f5f7fa;
  padding: 24px;
`

export default function App() {
  return (
    <AppRoot>
      <HomePage />
    </AppRoot>
  )
}