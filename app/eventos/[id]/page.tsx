'use client'

import { use, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import EventoPlatos from '@/components/EventoPlatos'
import EventoPersonal from '@/components/EventoPersonal'
import ResumenEvento from '@/components/ResumenEvento'
import EventoBebidas from '@/components/EventoBebidas'
import ExportarPDF from '@/components/ExportarPDF'
import Link from 'next/link'

type Evento = {
  id: string
  nombre: string
  fecha: string
  contacto: string
  telefono: string
  direccion: string
  estado?: string
}

export default function EventoDetalle({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = use(params)

  const [evento, setEvento] =
    useState<Evento | null>(null)

  useEffect(() => {
    cargarEvento()
  }, [])

  async function cargarEvento() {

    const { data, error } = await supabase
      .from('eventos')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.log(error)
      return
    }

    setEvento(data)
  }

  async function guardarCambios() {

  await supabase
    .from('eventos')
    .update({
      nombre: evento?.nombre,
      fecha: evento?.fecha,
      contacto: evento?.contacto,
      telefono: evento?.telefono,
      direccion: evento?.direccion,
      estado: evento?.estado,
    })
    .eq('id', id)

  alert('Evento actualizado')
}

async function eliminarEvento() {

  
  const confirmar = confirm(
    '¿Eliminar este evento?'
  )

  if (!confirmar) return

  await supabase
    .from('eventos')
    .delete()
    .eq('id', id)

  window.location.href = '/'
}
  if (!evento) {

    return (
      <div className="p-10">
        Cargando evento...
      </div>
    )
  }

  return (

    <main
  id="evento-pdf"
  className="min-h-screen bg-gray-100 p-8"
>

      <div className="max-w-6xl mx-auto">
      <div className="flex gap-4 mb-6">

      <Link
        href="/"
        className="bg-gray-700 text-white px-5 py-3 rounded-xl"
      >
        ← Volver
      </Link>

      <Link
        href="/"
        className="bg-blue-600 text-white px-5 py-3 rounded-xl"
      >
        + Nuevo Evento
      </Link>

    </div>

        <div className="bg-white rounded-2xl shadow p-8">

          <div className="flex gap-4 mb-6">
            <button
             onClick={eliminarEvento}
             className="bg-red-600 text-white px-5 py-3 rounded-xl mb-6"
             >
             Eliminar Evento
            </button>
            <button
  onClick={guardarCambios}
  className="bg-blue-600 text-white px-5 py-3 rounded-xl mb-6 ml-4"
>
  Guardar Cambios
</button>
                    
            {evento.nombre}
          </div>
          <h1 className="text-4xl font-bold mb-6">
  {evento.nombre}
</h1>

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <div className="grid gap-4">

  <input
    className="border p-3 rounded-xl text-black"
    value={evento.nombre}
    onChange={(e) =>
      setEvento({
        ...evento,
        nombre: e.target.value,
      })
    }
  />

  <input
    type="date"
    className="border p-3 rounded-xl text-black"
    value={evento.fecha}
    onChange={(e) =>
      setEvento({
        ...evento,
        fecha: e.target.value,
      })
    }
  />

  <input
    className="border p-3 rounded-xl text-black"
    value={evento.contacto}
    onChange={(e) =>
      setEvento({
        ...evento,
        contacto: e.target.value,
      })
    }
  />

  <input
    className="border p-3 rounded-xl text-black"
    value={evento.telefono}
    onChange={(e) =>
      setEvento({
        ...evento,
        telefono: e.target.value,
      })
    }
  />

  <input
    className="border p-3 rounded-xl text-black"
    value={evento.direccion}
    onChange={(e) =>
      setEvento({
        ...evento,
        direccion: e.target.value,
      })
    }
  />
  <select
  className="border p-3 rounded-xl"
  value={evento.estado || 'Pendiente'}
  onChange={(e) =>
    setEvento({
      ...evento,
      estado: e.target.value,
    })
  }
>

  <option value="Pendiente">
    🟡 Pendiente
  </option>

  <option value="Confirmado">
    🟢 Confirmado
  </option>

  <option value="Realizado">
    🔵 Realizado
  </option>

  <option value="Cancelado">
    🔴 Cancelado
  </option>

</select>

</div>


            </div>

          </div>

        </div>
        <EventoPlatos eventoId={id} />
        <EventoBebidas eventoId={id} />
        <EventoPersonal eventoId={id} />
        <ResumenEvento eventoId={id} />
        <div className="mt-10">
  <ExportarPDF />
</div>

      </div>

    </main>
  )

}