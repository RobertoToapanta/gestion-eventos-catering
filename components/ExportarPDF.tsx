'use client'

import jsPDF from 'jspdf'

export default function ExportarPDF() {

  function exportarPDF() {

    const pdf = new jsPDF()

    pdf.text(
      'Evento exportado correctamente',
      20,
      20
    )

    pdf.save('evento.pdf')
  }

  return (

    <button
      onClick={exportarPDF}
      className="bg-black text-white px-6 py-4 rounded-xl"
    >
      Exportar PDF
    </button>

  )
}