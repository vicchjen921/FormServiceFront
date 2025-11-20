import React from 'react'
import styled from 'styled-components'
import ContactForm from '@/features/contactForm/ui/ContactForm'
import SubmissionList from '@/features/submissionList/ui/SubmissionList'

const Container = styled.div`
  max-width:1100px;
  margin: 24px auto;
  display:grid;
  grid-template-columns: 1fr 420px;
  gap: 20px;
  align-items:start;
  @media (max-width:980px) { grid-template-columns: 1fr; }
`
const Card = styled.div`
  background:#fff;
  border-radius:10px;
  padding:18px;
  box-shadow: 0 6px 18px rgba(31,41,55,0.06);
`

export default function HomePage() {
  return (
    <Container>
      <Card>
        <h2>Contact Form</h2>
        <ContactForm />
      </Card>
      <Card>
        <h3>Submissions</h3>
        <SubmissionList />
      </Card>
    </Container>
  )
}