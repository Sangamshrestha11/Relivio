import { dateFromToday } from '../../shared/utils/format'

// Returns one message per wrong field. An empty object means the form is valid.
export function validateDisaster(values) {
  const errors = {}
  if (values.title.trim().length < 3) errors.title = 'Enter a name with at least 3 characters.'
  if (!values.category) errors.category = 'Select a disaster type.'
  if (!values.district) errors.district = 'Select a district.'
  if (!values.location.trim()) errors.location = 'Enter the municipality or location.'
  if (!values.date) errors.date = 'Select the reported date.'
  else if (values.date > dateFromToday()) errors.date = 'The date cannot be in the future.'
  if (!values.severity) errors.severity = 'Select a severity.'
  if (!values.status) errors.status = 'Select a status.'
  if (values.description.trim().length < 10) {
    errors.description = 'Describe the situation in at least 10 characters.'
  }
  return errors
}