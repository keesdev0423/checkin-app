"use client"

import dynamic from "next/dynamic"
import { useState } from "react"

const QrReader = dynamic(() => import("react-qr-scanner"), {
  ssr: false
})

export default function QrScanner() {
  const [result, setResult] = useState("")

  const handleScan = (data) => {
    if (data) {
      setResult(data.text)
      console.log("QR:", data.text)
    }
  }

  const handleError = (err) => {
    console.error(err)
  }

  return (
    <div>
      <QrReader
        delay={300}
        onError={handleError}
        onScan={handleScan}
        style={{ width: "100%" }}
      />
      <p>Resultado: {result}</p>
    </div>
  )
}