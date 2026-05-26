'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Bebida = {
  id?: string
  nombre: string
  cantidad: number
  precio: number
}

export default function EventoBebidas({
  eventoId,
}: {
  eventoId: string
}) {

  const [bebidas, setBebidas] =
    useState<Bebida[]>([])

  useEffect(() => {
    cargarBebidas()
  }, [])

  async function cargarBebidas() {

    const { data } = await supabase
      .from('bebidas')
      .select('*')
      .eq('evento_id', eventoId)

    if (data) {

      setBebidas(
  data.map((b) => ({
    id: b.id,
    nombre: b.nombre,
    cantidad: b.cantidad,
    precio: b.precio,
  }))
)
    }
  }

  function agregarBebida() {

    setBebidas([
      ...bebidas,
      {
        nombre: '',
        cantidad: 1,
        precio: 0,
      },
    ])
  }

  function actualizar(
    index: number,
    campo: keyof Bebida,
    valor: string | number
  ) {

    const copia = [...bebidas]

    copia[index] = {
      ...copia[index],
      [campo]: valor,
    }

    setBebidas(copia)
  }

  async function eliminarBebida(index: number) {

  const bebida = bebidas[index]

  if (bebida.id) {

    await supabase
      .from('bebidas')
      .delete()
      .eq('id', bebida.id)
  }

  const copia = [...bebidas]

  copia.splice(index, 1)

  setBebidas(copia)
}

  async function guardarBebidas() {

  for (const bebida of bebidas) {

    if (bebida.id) {

      await supabase
        .from('bebidas')
        .update({
          nombre: bebida.nombre,
          cantidad: bebida.cantidad,
          precio: bebida.precio,
          total:
            bebida.cantidad * bebida.precio,
        })
        .eq('id', bebida.id)

    } else {

      await supabase
        .from('bebidas')
        .insert({
          evento_id: eventoId,
          nombre: bebida.nombre,
          cantidad: bebida.cantidad,
          precio: bebida.precio,
          total:
            bebida.cantidad * bebida.precio,
        })
    }
  }

  alert('Bebidas guardadas')
}

  const totalGeneral = useMemo(() => {

    return bebidas.reduce((acc, bebida) => {

      return acc + bebida.cantidad * bebida.precio

    }, 0)

  }, [bebidas])

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Bebidas Evento
        </h2>

        <button
          onClick={agregarBebida}
          className="bg-purple-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Bebida
        </button>

      </div>

      <div className="grid gap-4">

        {bebidas.map((bebida, index) => (

          <div
            key={index}
            className="grid md:grid-cols-5 gap-4"
          >

            <input
              className="border p-3 rounded-xl"
              placeholder="Nombre bebida"
              value={bebida.nombre}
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
              value={bebida.cantidad}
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
              value={bebida.precio}
              onChange={(e) =>
                actualizar(
                  index,
                  'precio',
                  Number(e.target.value)
                )
              }
            />

            <div className="flex items-center font-bold text-xl">

              {bebida.cantidad * bebida.precio} €

            </div>

            <button
              onClick={() =>
                eliminarBebida(index)
              }
              className="bg-red-600 text-white rounded-lg w-10 h-10 flex items-center justify-center"
            >
              🗑
            </button>

          </div>

        ))}

      </div>

      <div className="mt-8 flex justify-between items-center">

        <h3 className="text-3xl font-bold">

          Total Bebidas: {totalGeneral} €

        </h3>

        <button
          onClick={guardarBebidas}
          className="bg-gray-900 text-white px-6 py-4 rounded-xl"
        >
          Guardar Bebidas
        </button>

      </div>

    </div>

  )
}