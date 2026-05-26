'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function EventForm() {

  const [nombre, setNombre] = useState('')
  const [fecha, setFecha] = useState('')
  const [contacto, setContacto] = useState('')
  const [telefono, setTelefono] = useState('')
  const [direccion, setDireccion] = useState('')

  async function crearEvento() {

    const { error } = await supabase
      .from('eventos')
      .insert({
        nombre,
        fecha,
        contacto,
        telefono,
        direccion
      })

    if (error) {
      console.log(error)
      alert('Error al guardar')
      return
    }

    alert('Evento guardado')

    setNombre('')
    setFecha('')
    setContacto('')
    setTelefono('')
    setDireccion('')
  }

  return (

    <div className="bg-white p-6 rounded-2xl shadow">

      <h2 className="text-2xl font-bold mb-6">
        Nuevo Evento
      </h2>

      <div className="grid gap-4">

        <input
          className="border p-3 rounded-xl"
          placeholder="Nombre evento"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="date"
          className="border p-3 rounded-xl"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Contacto"
          value={contacto}
          onChange={(e) => setContacto(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
        />

        <button
          onClick={crearEvento}
          className="bg-black text-white p-4 rounded-xl"
        >
          Guardar Evento
        </button>

      </div>

    </div>
  )
}