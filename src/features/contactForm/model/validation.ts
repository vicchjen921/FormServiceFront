export function validate(fields: Record<string, any>): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!fields.name || !String(fields.name).trim()) errors.name = 'Name is required'
  if (!fields.email || !/^\S+@\S+\.\S+$/.test(String(fields.email))) errors.email = 'Valid email required'
  if (!fields.subject || !String(fields.subject).trim()) errors.subject = 'Please choose a subject'
  if (!fields.birthDate) errors.birthDate = 'Birth date is required'
  if (!fields.gender) errors.gender = 'Gender is required'
  if (!fields.acceptTerms) errors.acceptTerms = 'You must accept the terms'
  if (!fields.message || String(fields.message).trim().length < 10) errors.message = 'Message must be at least 10 characters'
  return errors
}