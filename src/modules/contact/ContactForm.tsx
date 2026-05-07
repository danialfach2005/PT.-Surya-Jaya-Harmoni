'use client'

import { useState } from 'react'
import { Send, CheckCircle, Loader2 } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    // Simulate API call — replace with actual leadService.sendLead()
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-xl text-neutral-900 mb-2">
          Inquiry Terkirim!
        </h3>
        <p className="text-sm text-neutral-500 max-w-md mx-auto mb-6">
          Terima kasih telah menghubungi kami. Tim kami akan merespons dalam 1 jam
          kerja.
        </p>
        <button
          onClick={() => {
            setSubmitted(false)
            setForm({
              name: '',
              email: '',
              phone: '',
              company: '',
              service: '',
              message: '',
            })
          }}
          className="btn-secondary text-sm"
        >
          Kirim Inquiry Lagi
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Nama Lengkap *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className="input-field"
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
            No. Telepon *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="0812xxxxxxxx"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Perusahaan
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="PT. Contoh"
            className="input-field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-1.5">
          Layanan yang Dibutuhkan
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className="input-field"
        >
          <option value="">-- Pilih Layanan --</option>
          <option value="sparepart">Penyediaan Sparepart</option>
          <option value="konsultasi">Konsultasi Teknis</option>
          <option value="supply-chain">Supply Chain Support</option>
          <option value="custom">Custom Order</option>
          <option value="other">Lainnya</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1.5">
          Deskripsi Kebutuhan *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Jelaskan kebutuhan sparepart Anda: part number, merk alat berat, tipe mesin, atau deskripsi komponen..."
          className="input-field resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        id="contact-submit-btn"
        className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Mengirim...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>Kirim Inquiry</span>
          </>
        )}
      </button>
    </form>
  )
}
