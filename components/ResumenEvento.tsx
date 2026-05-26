'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function ResumenEvento({
  eventoId,
}: {
  eventoId: string
}) {

  const [totalPlatos, setTotalPlatos] =
    useState(0)

  const [totalBebidas, setTotalBebidas] =
    useState(0)

  const [totalPersonal, setTotalPersonal] =
    useState(0)

  useEffect(() => {
    cargarDatos()
  }, [])

  async function cargarDatos() {

    const { data: platos } =
      await supabase
        .from('platos')
        .select('total')
        .eq('evento_id', eventoId)

    const { data: bebidas } =
      await supabase
        .from('bebidas')
        .select('total')
        .eq('evento_id', eventoId)

    const { data: personal } =
      await supabase
        .from('personal')
        .select('total')
        .eq('evento_id', eventoId)

    const sumaPlatos =
      platos?.reduce(
        (acc, item) =>
          acc + Number(item.total),
        0
      ) || 0

    const sumaBebidas =
      bebidas?.reduce(
        (acc, item) =>
          acc + Number(item.total),
        0
      ) || 0

    const sumaPersonal =
      personal?.reduce(
        (acc, item) =>
          acc + Number(item.total),
        0
      ) || 0

    setTotalPlatos(sumaPlatos)
    setTotalBebidas(sumaBebidas)
    setTotalPersonal(sumaPersonal)
  }

  const totalEvento =
    totalPlatos +
    totalBebidas +
    totalPersonal

  return (

    <div className="bg-gray-900 text-white rounded-2xl shadow p-8 mt-10">

      <h2 className="text-4xl font-bold mb-8">
        Resumen Evento
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white/10 rounded-2xl p-6">

          <h3 className="text-2xl mb-2">
            Platos
          </h3>

          <p className="text-4xl font-bold">
            {totalPlatos} €
          </p>

        </div>

        <div className="bg-white/10 rounded-2xl p-6">

          <h3 className="text-2xl mb-2">
            Bebidas
          </h3>

          <p className="text-4xl font-bold">
            {totalBebidas} €
          </p>

        </div>

        <div className="bg-white/10 rounded-2xl p-6">

          <h3 className="text-2xl mb-2">
            Personal
          </h3>

          <p className="text-4xl font-bold">
            {totalPersonal} €
          </p>

        </div>

      </div>

      <div className="mt-10 border-t border-white/20 pt-8">

        <h3 className="text-5xl font-bold">

          TOTAL EVENTO: {totalEvento} €

        </h3>

      </div>

    </div>

  )
}