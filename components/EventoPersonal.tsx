'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Persona = {
  id?: string
  nombre: string
  cargo: string
  entrada: string
  salida: string
  precioHora: number
}

export default function EventoPersonal({
  eventoId,
}: {
  eventoId: string
}) {

  const [personal, setPersonal] =
    useState<Persona[]>([])

  useEffect(() => {
    cargarPersonal()
  }, [])

  async function cargarPersonal() {

    const { data } = await supabase
      .from('personal')
      .select('*')
      .eq('evento_id', eventoId)

    if (data) {

      setPersonal(
  data.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    cargo: p.cargo,
    entrada: p.hora_entrada,
    salida: p.hora_salida,
    precioHora: p.precio_hora,
  }))
)
    }
  }

  function agregarPersonal() {

    setPersonal([
      ...personal,
      {
        nombre: '',
        cargo: '',
        entrada: '',
        salida: '',
        precioHora: 0,
      },
    ])
  }

  function actualizar(
    index: number,
    campo: keyof Persona,
    valor: string | number
  ) {

    const copia = [...personal]

    copia[index] = {
      ...copia[index],
      [campo]: valor,
    }

    setPersonal(copia)
  }

  function calcularHoras(
    entrada: string,
    salida: string
  ) {

    if (!entrada || !salida) return 0

    const inicio = new Date(`2024-01-01T${entrada}`)
    const fin = new Date(`2024-01-01T${salida}`)

    return (
      (fin.getTime() - inicio.getTime()) / 3600000
    )
  }

  async function guardarPersonal() {

  for (const persona of personal) {

    const horas = calcularHoras(
      persona.entrada,
      persona.salida
    )

    if (persona.id) {

      await supabase
        .from('personal')
        .update({
          nombre: persona.nombre,
          cargo: persona.cargo,
          hora_entrada: persona.entrada,
          hora_salida: persona.salida,
          horas,
          precio_hora: persona.precioHora,
          total: horas * persona.precioHora,
        })
        .eq('id', persona.id)

    } else {

      await supabase
        .from('personal')
        .insert({
          evento_id: eventoId,
          nombre: persona.nombre,
          cargo: persona.cargo,
          hora_entrada: persona.entrada,
          hora_salida: persona.salida,
          horas,
          precio_hora: persona.precioHora,
          total: horas * persona.precioHora,
        })
    }
  }

  alert('Personal guardado')
}
async function eliminarPersonal(index: number) {

  const persona = personal[index]

  if (persona.id) {

    await supabase
      .from('personal')
      .delete()
      .eq('id', persona.id)
  }

  const copia = [...personal]

  copia.splice(index, 1)

  setPersonal(copia)
}

  const totalGeneral = useMemo(() => {

    return personal.reduce((acc, persona) => {

      const horas = calcularHoras(
        persona.entrada,
        persona.salida
      )

      return acc + horas * persona.precioHora

    }, 0)

  }, [personal])

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Personal Evento
        </h2>

        <button
          onClick={agregarPersonal}
          className="bg-green-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Personal
        </button>

      </div>

      <div className="grid gap-4">

        {personal.map((persona, index) => {

          const horas = calcularHoras(
            persona.entrada,
            persona.salida
          )

          const total =
            horas * persona.precioHora

          return (

            <div
              key={index}
              className="grid md:grid-cols-7 gap-4"
            >

              <input
                className="border p-3 rounded-xl"
                placeholder="Nombre"
                value={persona.nombre}
                onChange={(e) =>
                  actualizar(
                    index,
                    'nombre',
                    e.target.value
                  )
                }
              />

              <input
                className="border p-3 rounded-xl"
                placeholder="Cargo"
                value={persona.cargo}
                onChange={(e) =>
                  actualizar(
                    index,
                    'cargo',
                    e.target.value
                  )
                }
              />

              <input
                type="time"
                className="border p-3 rounded-xl"
                value={persona.entrada}
                onChange={(e) =>
                  actualizar(
                    index,
                    'entrada',
                    e.target.value
                  )
                }
              />

              <input
                type="time"
                className="border p-3 rounded-xl"
                value={persona.salida}
                onChange={(e) =>
                  actualizar(
                    index,
                    'salida',
                    e.target.value
                  )
                }
              />

              <input
                type="number"
                className="border p-3 rounded-xl"
                placeholder="€/Hora"
                value={persona.precioHora}
                onChange={(e) =>
                  actualizar(
                    index,
                    'precioHora',
                    Number(e.target.value)
                  )
                }
              />

              <div className="flex items-center font-bold text-xl">

                {total} €

              </div>
              <button
  onClick={() =>
    eliminarPersonal(index)
  }
  className="bg-red-600 text-white rounded-lg w-10 h-10 flex items-center justify-center"
>
  🗑
</button>

            </div>

          )
        })}

      </div>

      <div className="mt-8 flex justify-between items-center">

        <h3 className="text-3xl font-bold">

          Total Personal: {totalGeneral} €

        </h3>

        <button
          onClick={guardarPersonal}
          className="bg-gray-900 text-white px-6 py-4 rounded-xl"
        >
          Guardar Personal
        </button>

      </div>

    </div>

  )
}