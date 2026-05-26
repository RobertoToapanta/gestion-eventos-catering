'use client'

import { useEffect, useState } from 'react'
import EventForm from '@/components/EventForm'
import PlatosTable from '@/components/PlatosTable'
import PersonalTable from '@/components/PersonalTable'
import BebidasTable from '@/components/BebidasTable'
import ProductosTable from '@/components/ProductosTable'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Home() {

  const [eventos, setEventos] = useState<any[]>([])
  const [busqueda, setBusqueda] = useState('') 
  const eventosFiltrados = eventos.filter((evento) => {

    return evento.nombre
      .toLowerCase()
      .includes(
        busqueda.toLowerCase()
      )
  })

  useEffect(() => {
    cargarEventos()
  }, [])

  async function cargarEventos() {

    const { data } = await supabase
      .from('eventos')
      .select('*')
      .order('fecha')

    setEventos(data || [])
  }

  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Gestión Eventos Catering
        </h1>

        <EventForm />
        <div className="my-8">

  <input
    className="w-full border p-4 rounded-2xl"
    placeholder="Buscar evento..."
    value={busqueda}
    onChange={(e) =>
      setBusqueda(e.target.value)
    }
  />

</div>
        <PlatosTable />
        <PersonalTable />
        <BebidasTable />
        <ProductosTable />

        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Eventos
          </h2>

          <div className="grid gap-4">

            {eventosFiltrados.map((evento) => {

  return (

    <Link
      href={`/eventos/${evento.id}`}
      key={evento.id}
      className="bg-white rounded-2xl shadow p-6 block"
    >

      <h3 className="text-2xl font-bold">
        {evento.nombre}
      </h3>

      <p className="mt-2">
        📅 {evento.fecha}
      </p>

      <p>
        👤 {evento.contacto}
      </p>

      <p>
        📞 {evento.telefono}
      </p>

      <p>
        📍 {evento.direccion}
      </p>

    </Link>

  )

})}

          </div>

        </div>

      </div>

    </main>

  )
}