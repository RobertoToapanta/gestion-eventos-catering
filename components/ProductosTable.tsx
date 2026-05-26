'use client'

import { useState } from 'react'

type Producto = {
  nombre: string
  cantidad: number
  observaciones: string
}

export default function ProductosTable() {

  const [productos, setProductos] = useState<Producto[]>([
    {
      nombre: '',
      cantidad: 1,
      observaciones: '',
    },
  ])

  function actualizar(
    index: number,
    campo: keyof Producto,
    valor: string | number
  ) {

    const copia = [...productos]

    copia[index] = {
      ...copia[index],
      [campo]: valor,
    }

    setProductos(copia)
  }

  function agregarProducto() {

    setProductos([
      ...productos,
      {
        nombre: '',
        cantidad: 1,
        observaciones: '',
      },
    ])
  }

  return (

    <div className="bg-white rounded-2xl shadow p-6 mt-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold">
          Productos / Material
        </h2>

        <button
          onClick={agregarProducto}
          className="bg-orange-600 text-white px-5 py-3 rounded-xl"
        >
          Añadir Producto
        </button>

      </div>

      <div className="overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-3">
                Producto
              </th>

              <th className="text-left py-3">
                Cantidad
              </th>

              <th className="text-left py-3">
                Observaciones
              </th>

            </tr>

          </thead>

          <tbody>

            {productos.map((producto, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="py-3">

                  <input
                    className="border p-2 rounded-xl w-full"
                    value={producto.nombre}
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
                    value={producto.cantidad}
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
                    className="border p-2 rounded-xl w-full"
                    value={producto.observaciones}
                    onChange={(e) =>
                      actualizar(
                        index,
                        'observaciones',
                        e.target.value
                      )
                    }
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}
