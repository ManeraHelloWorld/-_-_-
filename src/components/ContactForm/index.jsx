import { useState } from 'react'
import { useForm } from 'react-hook-form'
import styles from './styles.module.css'

function validPhone(value) {
  const digits = value.replace(/\D/g, '')
  const allowed = /^\+?[\d ()-]+$/.test(value.trim())
  return allowed && digits.length >= 7 && digits.length <= 15
}

export default function ContactForm({ items, total, onSuccess }) {
  const isOrder = Boolean(items)
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, reset, setError, formState } = useForm()
  const { errors, isSubmitting } = formState
  const buttonText = isOrder ? 'Order' : 'Get a discount'
  const sentText = isOrder ? 'The Order is Placed' : 'Request Submitted'

  async function submit(data) {
    const url = isOrder ? '/api/order/send' : '/api/sale/send'
    const body = new URLSearchParams(data)
    if (isOrder) {
      body.set('items', JSON.stringify(items))
      body.set('total', total.toFixed(2))
    }

    try {
      const response = await fetch(url, { method: 'POST', body })
      const result = await response.json()
      if (!response.ok || result.status !== 'OK') throw new Error()
      reset()
      setSent(true)
      if (isOrder) onSuccess()
    } catch {
      setError('root', { message: 'Could not send your request. Please try again.' })
    }
  }

  return (
    <form className={isOrder ? styles.order : styles.discount} onSubmit={handleSubmit(submit)} noValidate>
      <input
        type="text" autoComplete="name" placeholder="Name" aria-label="Name"
        {...register('name', { required: true, pattern: /\S/ })}
        disabled={isSubmitting || sent}
      />
      {errors.name && <span role="alert">Enter your name.</span>}
      <input
        type="tel" autoComplete="tel" placeholder="Phone number" aria-label="Phone number"
        {...register('phone', { validate: validPhone })}
        disabled={isSubmitting || sent}
      />
      {errors.phone && <span role="alert">Enter a phone number with 7–15 digits.</span>}
      <input
        type="email" autoComplete="email" placeholder="Email" aria-label="Email"
        {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
        disabled={isSubmitting || sent}
      />
      {errors.email && <span role="alert">Enter a valid email address.</span>}
      {errors.root && <span role="alert">{errors.root.message}</span>}
      <button className="button" type="submit" disabled={isSubmitting || sent} aria-live="polite">
        {isSubmitting ? 'Sending…' : sent ? sentText : buttonText}
      </button>
    </form>
  )
}
