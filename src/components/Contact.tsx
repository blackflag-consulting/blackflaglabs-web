import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { contact, site } from '../data/content'
import { Reveal } from './Reveal'
import { Section } from './Section'

type FieldName = 'name' | 'company' | 'email' | 'message'

type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>

const EMPTY_VALUES: Values = { name: '', company: '', email: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const validate = (values: Values): Errors => {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim())
    errors.message = 'Please tell us about your project.'
  return errors
}

interface FieldProps {
  name: FieldName
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: 'text' | 'email'
  autoComplete?: string
  required?: boolean
  multiline?: boolean
}

function Field({
  name,
  label,
  value,
  error,
  onChange,
  type = 'text',
  autoComplete,
  required = false,
  multiline = false,
}: FieldProps) {
  const errorId = `${name}-error`
  const shared = {
    id: name,
    name,
    value,
    autoComplete,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value),
    className: `bg-ink placeholder:text-muted/50 w-full rounded-lg border px-4 py-3 text-sm text-white transition-colors ${
      error ? 'border-red-500/70' : 'border-line focus:border-accent'
    }`,
  }

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
        {!required && <span className="text-muted/60"> (optional)</span>}
      </label>
      {multiline ? (
        <textarea
          {...shared}
          rows={5}
          className={`${shared.className} resize-y`}
        />
      ) : (
        <input {...shared} type={type} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState<Values>(EMPTY_VALUES)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')

  const update = (field: FieldName) => (value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) =>
      previous[field] ? { ...previous, [field]: undefined } : previous,
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('Please correct the highlighted fields and try again.')
      return
    }

    const body = [
      `Name: ${values.name.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n')

    const subject = `Project enquiry from ${values.name.trim()}`
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    setStatus(
      'Opening your email app with this message ready to send. If nothing happens, email us directly using the address below.',
    )
  }

  return (
    <Section
      id="contact"
      title={contact.title}
      description={contact.body}
      centered
    >
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <form onSubmit={handleSubmit} noValidate className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                name="name"
                label="Name"
                required
                autoComplete="name"
                value={values.name}
                error={errors.name}
                onChange={update('name')}
              />
              <Field
                name="company"
                label="Company"
                autoComplete="organization"
                value={values.company}
                error={errors.company}
                onChange={update('company')}
              />
            </div>
            <Field
              name="email"
              label="Email"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              error={errors.email}
              onChange={update('email')}
            />
            <Field
              name="message"
              label="Message"
              required
              multiline
              value={values.message}
              error={errors.message}
              onChange={update('message')}
            />

            <button
              type="submit"
              className="bg-accent hover:bg-accent-bright mt-1 w-full rounded-lg px-6 py-3.5 text-sm font-medium text-white shadow-[0_0_40px_-12px_rgba(59,130,246,0.75)] transition-colors sm:w-auto sm:justify-self-start sm:px-8"
            >
              {contact.submitLabel}
            </button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status}
            </p>
          </form>
        </Reveal>

        <Reveal delay={80}>
          <p className="border-line mt-10 border-t pt-8 text-center text-sm">
            Email:{' '}
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-accent-bright rounded-sm font-medium hover:underline"
            >
              {site.contactEmail}
            </a>
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
