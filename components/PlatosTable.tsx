'use client'

import { useMemo, useState } from 'react'

type Plato = {
  nombre: string
  cantidad: number
  precio: number
}

export default function PlatosTable() {

  const [platos, setPlatos] = useState<Plato[]>([
    {
      nombre: '',
      cantidad: 1,
      precio: 0,
    },
  ])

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

  const totalGeneral = useMemo(() => {

    return platos.reduce((acc, plato) => {

      return acc + plato.cantidad * plato.precio

    }, 0)

  }, [platos])

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Platos
        </h2>

        <button
          onClick={agregarPlato}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Plato
        </button>

      </div>

      <div className="overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">
                Plato
              </th>

              <th className="text-left py-3">
                Cantidad
              </th>

              <th className="text-left py-3">
                Precio
              </th>

              <th className="text-left py-3">
                Total
              </th>

            </tr>

          </thead>

          <tbody>

            {platos.map((plato, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="py-3">

                  <input
                    className="border p-2 rounded-xl w-full"
                    value={plato.nombre}
                    onChange={(e) =>
                      actualizar(
                        index,
                        'nombre',
                        e.target.value
                      )
                    }
                  />

                </td>

                <td>

                  <input
                    type="number"
                    className="border p-2 rounded-xl w-24"
                    value={plato.cantidad}
                    onChange={(e) =>
                      actualizar(
                        index,
                        'cantidad',
                        Number(e.target.value)
                      )
                    }
                  />

                </td>

                <td>

                  <input
                    type="number"
                    className="border p-2 rounded-xl w-24"
                    value={plato.precio}
                    onChange={(e) =>
                      actualizar(
                        index,
                        'precio',
                        Number(e.target.value)
                      )
                    }
                  />

                </td>

                <td className="font-bold">

                  {plato.cantidad * plato.precio} €

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-6 text-right">

        <h3 className="text-3xl font-bold">

          Total: {totalGeneral} €

        </h3>

      </div>

    </div>

  )
}