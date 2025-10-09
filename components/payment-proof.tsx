// PaymentProof.tsx — con confeti 🎉

"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { submitEntry } from "@/app/actions/submitEntry"
import { uploadImage } from "@/app/actions/uploadToImageKit"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { driver } from "driver.js"
import 'driver.js/dist/driver.css'

// ✅ Importamos confetti
import confetti from "canvas-confetti"

type PersonalData = {
  fullName: string
  idNumber: string
  phone: string
  countryCode: string
  countryName: string
  paymentReference: string
  accountHolder: string
  email: string // ✅ Añadido
}

export function PaymentProof({
  selectedTickets,
  personalData,
  onSuccess,
}: {
  selectedTickets: number[]
  personalData: PersonalData
  onSuccess?: () => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null

    if (selectedFile && selectedFile.size > 1 * 1024 * 1024) {
      alert("❌ El archivo excede el tamaño máximo permitido (1MB)")
      e.target.value = ""
      return
    }

    if (selectedFile && !selectedFile.type.startsWith("image/")) {
      alert("❌ Solo se permiten imágenes (JPG, PNG, WEBP, etc.)")
      e.target.value = ""
      return
    }

    setFile(selectedFile)

    if (selectedFile) {
      const reader = new FileReader()
      reader.onload = () => {
        setPreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
    } else {
      setPreviewUrl(null)
    }
  }

  const handleSubmit = async () => {
    
    if (!file) {
      alert("⚠️ Por favor, selecciona un archivo de comprobante de pago (imagen).")
      return
    }

    if (selectedTickets.length === 0) {
      alert("⚠️ Debes seleccionar al menos un boleto.")
      return
    }

    if (!personalData.fullName?.trim()) {
      alert('⚠️ El campo "Nombres y Apellidos" es obligatorio.')
      return
    }

    if (!personalData.idNumber?.trim()) {
      alert('⚠️ El campo "Cédula" es obligatorio.')
      return
    }

    if (!personalData.phone?.trim()) {
      alert('⚠️ El campo "Teléfono" es obligatorio.')
      return
    }

    if (!personalData.countryCode?.trim()) {
      alert('⚠️ El campo "País" es obligatorio.')
      return
    }

    if (!personalData.paymentReference?.trim()) {
      alert('⚠️ El campo "Referencia de pago" es obligatorio.')
      return
    }

    if (!personalData.accountHolder?.trim()) {
      alert('⚠️ El campo "Titular de la cuenta" es obligatorio.')
      return
    }

    if (!personalData.email?.trim()) {
      alert('⚠️ El campo "Email" es obligatorio.')
      return
    }

    setIsSubmitting(true)

    try {
      const uploaded = await uploadImage(file)
      if (!uploaded.success || !uploaded.url) {
        alert(`❌ Error al subir el archivo: ${uploaded.error || "Intenta de nuevo"}`)
        return
      }

      const result = await submitEntry({
        ticketNumbers: selectedTickets,
        fullName: personalData.fullName.trim(),
        idNumber: personalData.idNumber.trim(),
        phone: personalData.phone.trim(),
        countryCode: personalData.countryCode,
        countryName: personalData.countryName,
        paymentReference: personalData.paymentReference?.trim() || "",
        accountHolder: personalData.accountHolder?.trim() || "",
        fileUrl: uploaded.url,
        fileName: file.name,
        mimeType: file.type,
        comment: comment.trim(),
        email: personalData.email.trim(), // ✅ Enviamos el email
      })

      if (result.success) {
        // ✅ ¡Éxito! Lanzamos confeti 🎉
        if (typeof window !== "undefined") {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"],
          })
        }

        alert("✅ ¡Compra registrada exitosamente!")
        setFile(null)
        setPreviewUrl(null)
        setComment("")
        if (onSuccess) onSuccess()
      } else {
        alert(`❌ ${result.message || "Error al registrar la compra"}`)
      }
    } catch (error: any) {
      console.error("Error inesperado:", error)
      alert(`❌ Error inesperado: ${error.message || "Intenta más tarde"}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const startTour = () => {
    if (typeof window === 'undefined') return

    const tour = driver({
      showProgress: true,
      allowKeyboardControl: true,
      allowClose: true,
      steps: [
        {
          element: '#payment-proof-title',
          popover: {
            title: 'Bienvenido al comprobante de pago',
            description: 'Aquí debes subir la captura o imagen que prueba que realizaste el pago por tus boletos.',
            side: 'bottom',
            align: 'center',
          },
        },
        {
          element: '#file-upload-area',
          popover: {
            title: 'Selecciona tu comprobante',
            description: 'Haz clic aquí para elegir una imagen desde tu dispositivo. Solo se aceptan JPG, PNG o WEBP, hasta 1MB.',
            side: 'top',
            align: 'center',
          },
        },
        {
          element: '#compression-tip',
          popover: {
            title: '¿Tu imagen es muy grande?',
            description: 'Si tu captura pesa más de 1MB, usa este enlace para comprimirla fácilmente sin perder calidad.',
            side: 'bottom',
            align: 'start',
          },
        },
        {
          element: '#optional-comment',
          popover: {
            title: 'Comentario opcional',
            description: 'Puedes dejar un mensaje adicional aquí, por ejemplo: “Pago por Zelle” o “Referencia: 1234”.',
            side: 'left',
            align: 'start',
          },
        },
        {
          element: '#submit-button',
          popover: {
            title: 'Enviar comprobante',
            description: 'Al hacer clic aquí, se verificará todo y se enviará tu compra. ¡Asegúrate de que todo esté correcto!',
            side: 'top',
            align: 'center',
          },
        },
        {
          element: '#help-button-proof',
          popover: {
            title: '¿Necesitas ayuda?',
            description: 'Puedes reiniciar este tutorial en cualquier momento haciendo clic aquí.',
            side: 'left',
            align: 'start',
          },
        },
      ],
    })

    tour.drive()
  }

  return (
    <div className="mb-8 p-[1px] rounded-xl bg-white/10">
      <Card className="bg-white/10 backdrop-blur-md text-white p-6 shadow-2xl rounded-xl border border-white/10">
        <div className="text-center mb-6">
          <div className="p-[1px] rounded-full bg-white/10 inline-block mb-4 shadow-lg">
            <div className="bg-stone/50 w-fit text-s text-white py-3 px-6 rounded-full flex items-center space-x-2">
              <h2
                id="payment-proof-title"
                className="text-lg sm:text-2xl font-black flex items-center justify-center space-x-2"
              >
                📄 Comprobante de Pago
              </h2>
              <button
                id="help-button-proof"
                onClick={startTour}
                className="ml-4 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm py-1 px-3 rounded-full flex items-center gap-1 transition-all duration-300 shadow-md"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-help-circle">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <line x1="12" y1="17" x2="12" y2="17"></line>
                </svg>
                ¿Cómo enviar?
              </button>
            </div>
          </div>
        </div>

        <label
          id="file-upload-area"
          htmlFor="file-upload"
          className="bg-white/10 cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-6 text-center block hover:border-yellow-500 transition relative"
        >
          {previewUrl && (
            <div className="mb-4 flex justify-center">
              <img
                src={previewUrl}
                alt="Vista previa"
                className="max-h-48 max-w-full rounded-lg shadow-md border border-gray-200 object-contain"
              />
            </div>
          )}

          <div className="text-black-500 text-4xl mb-2">⚠️</div>
          {file ? (
            <p className="text-sm text-white font-bold">{file.name}</p>
          ) : (
            <>
              <p className="text-sm text-white mb-2">SELECCIONA UN ARCHIVO DE PAGO</p>
              <p className="inline text-xs text-white bg-red-500"><b>Tamaño máximo: 1MB</b></p>
              <p className="text-xs text-white mb-2">Ejemplo: PAGOMÓVIL / ZELLE</p>
              <p className="text-xs text-white">Formatos aceptados: JPG, PNG, WEBP</p>
              <p id="compression-tip" className="text-xs text-white-600 mt-1">
                ¿Tu imagen es muy grande?{" "}
                <a
                  href="https://tinypng.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline bg-white text-black"
                >
                  <b>¡Comprímela aquí!</b>
                </a>
              </p>
            </>
          )}
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        <Textarea
          id="optional-comment"
          placeholder="Comentario opcional..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="text-center text-black bg-white backdrop-blur-md border border-white-400/30 !placeholder-gray-400 shadow-lg focus:ring-2 focus:ring-amber-400/50 transition-all duration-300"
        />

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              id="submit-button"
              disabled={isSubmitting}
              className="
                relative z-10 
                bg-gradient-to-tr from-pink-500 to-yellow-500 
                text-white font-bold 
                text-2xl 
                px-10 py-5 
                rounded-2xl 
                shadow-[0_0_30px_rgba(255,255,255,0.2)] 
                hover:scale-105 
                hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] 
                transition-all duration-500
              "
            >
              {isSubmitting ? "Enviando..." : "Enviar comprobante"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-lg font-bold">
                ⚠ Verifica tu pago
              </AlertDialogTitle>
              <AlertDialogDescription className="text-gray-600">
                Verifica que el monto enviado sea el correcto del de los tickets
                comprados.  
                Si todo está bien, presiona <strong>Aceptar</strong> para continuar.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl">Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleSubmit}
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
              >
                Aceptar y enviar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Card>
    </div>
  )
}