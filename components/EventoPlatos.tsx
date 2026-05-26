'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Plato = {
  id?: string
  nombre: string
  cantidad: number
  precio: number
}

export default function EventoPlatos({
  eventoId,
}: {
  eventoId: string
}) {

  const [platos, setPlatos] = useState<Plato[]>([])

  useEffect(() => {
    cargarPlatos()
  }, [])

  async function cargarPlatos() {

    const { data } = await supabase
      .from('platos')
      .select('*')
      .eq('evento_id', eventoId)

    if (data) {

  setPlatos(
    data.map((p) => ({
      id: p.id,
      nombre: p.nombre,
      cantidad: p.cantidad,
      precio: p.precio,
    }))
  )
}
  }

  function agregarPlato() {

    setPlatos([
      ...platos,
      {
        nombre: '',
        cantidad: 1,
        precio: 0,
      },
    ])
  }

  function actualizar(
    index: number,
    campo: keyof Plato,
    valor: string | number
  ) {

    const copia = [...platos]

    copia[index] = {
      ...copia[index],
      [campo]: valor,
    }

    setPlatos(copia)
  }
  async function eliminarPlato(index: number) {

  const plato = platos[index]

  if (plato.id) {

    await supabase
      .from('platos')
      .delete()
      .eq('id', plato.id)
  }

  const copia = [...platos]

  copia.splice(index, 1)

  setPlatos(copia)
}

  async function guardarPlatos() {

  for (const plato of platos) {

    if (plato.id) {

      await supabase
  .from('platos')
  .insert({
    evento_id: eventoId,
    nombre: plato.nombre,
    cantidad: Number(plato.cantidad),
    precio: Number(plato.precio),
    total:
      Number(plato.cantidad) *
      Number(plato.precio),
  })
        .eq('id', plato.id)

    } else {

      await supabase
        .from('platos')
        .insert({
          evento_id: eventoId,
          nombre: plato.nombre,
          cantidad: plato.cantidad,
          precio: plato.precio,
          total:
            plato.cantidad * plato.precio,
        })
    }
  }

  alert('Platos guardados')
}

  const totalGeneral = useMemo(() => {

    return platos.reduce((acc, plato) => {

      return acc + plato.cantidad * plato.precio

    }, 0)

  }, [platos])

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Platos Evento
        </h2>

        <button
          onClick={agregarPlato}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Plato
        </button>

      </div>

      <div className="grid gap-4">

        {platos.map((plato, index) => (

          <div
          key={index}
          className="grid md:grid-cols-5 gap-4"
          >

            <input
              className="border p-3 rounded-xl"
              placeholder="Nombre plato"
              value={plato.nombre}
              onChange={(e) =>
                actualizar(
                  index,
                  'nombre',
                  e.target.value
                )
              }
            />

            <input
              type="number"
              className="border p-3 rounded-xl"
              placeholder="Cantidad"
              value={plato.cantidad}
              onChange={(e) =>
                actualizar(
                  index,
                  'cantidad',
                  Number(e.target.value)
                )
              }
            />

            <input
              type="number"
              className="border p-3 rounded-xl"
              placeholder="Precio"
              value={plato.precio}
              onChange={(e) =>
                actualizar(
                  index,
                  'precio',
                  Number(e.target.value)
                )
              }
            />

            <div className="flex items-center font-bold text-xl">

              {plato.cantidad * plato.precio} €

            </div>
            <button
  onClick={() => eliminarPlato(index)}
  className="bg-red-600 text-white rounded-lg w-10 h-10 flex items-center justify-center"
>
 🗑
</button>

          </div>

        ))}

      </div>

      <div className="mt-8 flex justify-between items-center">

        <h3 className="text-3xl font-bold">

          Total: {totalGeneral} €

        </h3>

        <button
          onClick={guardarPlatos}
          className="bg-gray-900 text-white px-6 py-4 rounded-xl"
        >
          Guardar Platos
        </button>

      </div>

    </div>

  )
}