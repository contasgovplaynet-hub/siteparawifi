'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import QRCode from 'qrcode'
import { useEffect } from 'react'

export default function Home() {
  const [showModal, setShowModal] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [copied, setCopied] = useState(false)

  const wifiSSID = 'PLAYNET-2.4G'
  const wifiPassword = 'Playnet@@'
  const wifiSecurity = 'WPA' // WPA2-PSK (AES) uses WPA in QR code format

  useEffect(() => {
    // Generate QR code with WiFi credentials
    const wifiString = `WIFI:T:${wifiSecurity};S:${wifiSSID};P:${wifiPassword};;`
    QRCode.toDataURL(wifiString, { width: 300, margin: 2 })
      .then(url => setQrCodeUrl(url))
      .catch(err => console.error(err))
  }, [])

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(wifiPassword)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy password:', err)
    }
  }

  return (
    <>
      <main className="min-h-screen bg-black flex flex-col items-center justify-start px-4 py-12">
        {/* Logo */}
        <div className="mb-16 mt-8 relative logo-container">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Component%201%202-n7yxz3TnvLTZ1ekFT6P7YrlPZxph67.png"
            alt="PlayNet Logo"
            width={400}
            height={200}
            className="w-auto h-auto max-w-[90vw] logo-image relative z-10"
            priority
          />
        </div>

        {/* Buttons Container */}
        <div className="flex flex-col gap-8 w-full max-w-2xl">
          {/* WiFi Login Button */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="w-full py-4 px-6 bg-transparent border border-white text-white font-mono text-lg hover:bg-white/10 transition-colors duration-200"
            >
              Logar no WI-FI
            </button>
            <p className="text-white/60 font-mono text-sm pl-2">
              {'(entrar wifi)'}
            </p>
          </div>

          {/* WhatsApp Contact Button */}
          <div className="flex flex-col gap-2">
            <Link
              href="https://wa.me/5511972103153?text=%0A"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-transparent border border-white text-white font-mono text-lg hover:bg-white/10 transition-colors duration-200 text-center block"
            >
              Salvar Contato
            </Link>
            <p className="text-white/60 font-mono text-sm pl-2">
              {'(chamar no whatsapp)'}
            </p>
          </div>
        </div>
      </main>

      {showModal && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-zinc-900 border border-white/20 p-8 max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white font-mono text-2xl leading-none"
            >
              ×
            </button>

            <h2 className="text-white font-mono text-xl mb-6 text-center">
              Conectar ao Wi-Fi PLAYNET-2.4G
            </h2>

            <div className="flex flex-col items-center gap-6">
              {qrCodeUrl && (
                <div className="bg-white p-4">
                  <img src={qrCodeUrl || "/placeholder.svg"} alt="QR Code WiFi" className="w-64 h-64" />
                </div>
              )}

              <p className="text-white/80 font-mono text-sm text-center">
                Escaneie o QR Code com seu celular para conectar automaticamente ao Wi-Fi
              </p>

              <button
                onClick={copyPassword}
                className="w-full py-3 px-6 bg-transparent border border-white text-white font-mono text-base hover:bg-white/10 transition-colors duration-200"
              >
                {copied ? 'Senha Copiada!' : 'Copiar Senha'}
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  )
}
