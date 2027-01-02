import { useState } from 'react'
import Field from '../../../shared/components/Field'
import Modal from '../../../shared/components/Modal'
import {
  disasterStatuses,
  disasterTypes,
  districts,
  severities,
} from '../../../shared/config/options'
import { input, primary, secondary } from '../../../shared/styles/classes'
import { dateFromToday } from '../../../shared/utils/format'
import { validateDisaster } from '../validateDisaster'

const emptyDisaster = () => ({
  title: '',
  category: '',
  district: '',
  location: '',
  date: dateFromToday(),
  severity: '',
  status: 'Active',
  description: '',
})

// One form for both jobs: no disaster = Add, a disaster = Edit.
export default function DisasterForm({ disaster, onSave, onClose }) {
  const [values, setValues] = useState(() => disaster ?? emptyDisaster())
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const problems = validateDisaster(values)
    setErrors(problems)
    if (Object.keys(problems).length > 0) return
    onSave({
      ...values,
      title: values.title.trim(),
      location: values.location.trim(),
      description: values.description.trim(),
    })
  }

  // Settings that every input in this form shares.
  const control = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    className: `${input} ${errors[name] ? 'border-[#d94b4b]!' : ''}`,
  })

  const errorText = (name) =>
    errors[name] && (
      <span role="alert" className="text-sm font-medium text-[#c93c46]">
        {errors[name]}
      </span>
    )

  const dropdown = (name, label, choices) => (
    <Field label={label}>
      <select {...control(name)}>
        <option value="">Select {label.toLowerCase()}</option>
        {choices.map((choice) => (
          <option key={choice}>{choice}</option>
        ))}
      </select>
      {errorText(name)}
    </Field>
  )

  return (
    <Modal title={disaster ? 'Edit Disaster' : 'Add Disaster'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid items-start gap-4 sm:grid-cols-2">
        <Field label="Disaster name">
          <input {...control('title')} placeholder="Koshi River Flooding" />
          {errorText('title')}
        </Field>
        {dropdown('category', 'Disaster type', disasterTypes)}
        {dropdown('district', 'District', districts)}
        <Field label="Municipality / location">
          <input {...control('location')} placeholder="Barahakshetra" />
          {errorText('location')}
        </Field>
        <Field label="Reported date">
          <input {...control('date')} type="date" max={dateFromToday()} />
          {errorText('date')}
        </Field>
        {dropdown('severity', 'Severity', severities)}
        {dropdown('status', 'Status', disasterStatuses)}
        <div className="sm:col-span-2">
          <Field label="Description">
            <textarea
              {...control('description')}
              className={`${control('description').className} py-2`}
              rows={3}
              placeholder="What happened and what is the current situation?"
            />
            {errorText('description')}
          </Field>
        </div>
        <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
          <button type="button" className={secondary} onClick={onClose}>
            Cancel
          </button>
          <button className={primary}>{disaster ? 'Save Changes' : 'Add Disaster'}</button>
        </div>
      </form>
    </Modal>
  )
}