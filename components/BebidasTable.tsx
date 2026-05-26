'use client'

import { useMemo, useState } from 'react'

type Bebida = {
  nombre: string
  cantidad: number
  precio: number
}

export default function BebidasTable() {

  const [bebidas, setBebidas] = useState<Bebida[]>([
    {
      nombre: '',
      cantidad: 1,
      precio: 0,
    },
  ])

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

  const totalGeneral = useMemo(() => {

    return bebidas.reduce((acc, bebida) => {

      return acc + bebida.cantidad * bebida.precio

    }, 0)

  }, [bebidas])

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Bebidas
        </h2>

        <button
          onClick={agregarBebida}
          className="bg-purple-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Bebida
        </button>

      </div>

      <div className="overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">
                Bebida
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

            {bebidas.map((bebida, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="py-3">

                  <input
                    className="border p-2 rounded-xl w-full"
                    value={bebida.nombre}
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
                    value={bebida.cantidad}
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
                    value={bebida.precio}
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

                  {bebida.cantidad * bebida.precio} €

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-6 text-right">

        <h3 className="text-3xl font-bold">

          Total Bebidas: {totalGeneral} €

        </h3>

      </div>

    </div>

  )
}