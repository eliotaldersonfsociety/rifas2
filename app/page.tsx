// app/page.tsx
'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { RaffleInfo } from '@/components/raffle-info'
import { TicketGrid } from '@/components/ticket-grid'
import { PersonalDataForm } from '@/components/personal-data-form'
import { PaymentMethods } from '@/components/payment-methods'
import { PaymentProof } from '@/components/payment-proof'
import { TicketVerifier } from '@/components/ticket-verifier'
import { ImageGallery } from '@/components/image-gallery'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'

export default function Home() {
  const [selectedTickets, setSelectedTickets] = useState<number[]>([])

  // 👉 Estado para datos personales
  const [personalData, setPersonalData] = useState({
    fullName: '',
    idNumber: '',
    phone: '',
    countryCode: 'VE',
    countryName: 'Venezuela',
    paymentReference: '',
    accountHolder: '',
    email: '', // ✅ AÑADIDO
  })

  // 👉 Función para calcular el total en USD
  const calculateTotal = (tickets: number[]) => {
    return tickets.length * 10
  }

  // 👉 Función para calcular el total en Bs (NUEVA)
  const calculateTotalBs = (tickets: number[]) => {
    return tickets.length * 2500
  }

  const total = calculateTotal(selectedTickets)
  const totalBs = calculateTotalBs(selectedTickets) // ✅ Calculamos el total en bolívares

  // Esta función se pasa a PaymentProof y se ejecuta tras envío exitoso
  const handlePurchaseSuccess = () => {
    // ✅ Resetear tickets seleccionados
    setSelectedTickets([])
    // ✅ Resetear datos personales
    setPersonalData({
      fullName: '',
      idNumber: '',
      phone: '',
      countryCode: 'VE',
      countryName: 'Venezuela',
      paymentReference: '',
      accountHolder: '',
      email: '', // ✅ AÑADIDO
    })
    // Scroll suave al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen relative">
      {/* ✅ Fondo decorativo (solo fondo, sin contenido) */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-black to-blue-800 pointer-events-none" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.2)_0,rgba(255,255,255,0.2)_1px,transparent_2px,transparent_20px)] mix-blend-overlay opacity-50 pointer-events-none" />

      {/* ✅ Contenido real (en flujo normal, por encima del fondo) */}
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-6xl">
          <RaffleInfo />

          <div id="tickets-section" className="mb-12">
            <TicketGrid
              selectedTickets={selectedTickets}
              onSelectedTicketsChange={setSelectedTickets}
            />
          </div>

          <div id="payment-methods-section" className="mb-12">
            <PaymentMethods
              selectedTickets={selectedTickets}
              total={total}
              totalBs={totalBs}
            />
          </div>

          <div id="personal-data-section" className="mb-12">
            <PersonalDataForm
              value={personalData}
              onChange={setPersonalData}
            />
          </div>

          <div id="payment-proof-section" className="mb-12">
            <PaymentProof
              selectedTickets={selectedTickets}
              personalData={personalData}
              onSuccess={handlePurchaseSuccess}
            />
          </div>

          <div id="ticket-verifier-section" className="mb-12">
            <TicketVerifier />
          </div>

          <div id="gallery-section" className="mb-12">
            <ImageGallery />
          </div>

          <div id="faq-section" className="mb-12">
            <FAQ />
          </div>

          <Footer />
        </main>
      </div>
    </div>
  )
}