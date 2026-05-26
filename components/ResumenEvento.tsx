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

  const interval = setInterval(() => {
    cargarDatos()
  }, 1000)

  return () => clearInterval(interval)

}, [])

  async function cargarDatos() {

    const { data: platosData } =
      await supabase
        .from('platos')
        .select('*')
        .eq('evento_id', eventoId)

    const { data: bebidasData } =
      await supabase
        .from('bebidas')
        .select('*')
        .eq('evento_id', eventoId)

    const { data: personalData } =
      await supabase
        .from('personal')
        .select('*')
        .eq('evento_id', eventoId)

    const sumaPlatos =
      platosData?.reduce(
        (acc, item) =>
          acc +
          Number(item.cantidad) *
            Number(item.precio),
        0
      ) || 0

    const sumaBebidas =
      bebidasData?.reduce(
        (acc, item) =>
          acc +
          Number(item.cantidad) *
            Number(item.precio),
        0
      ) || 0

    const sumaPersonal =
      personalData?.reduce(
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
            {totalPlatos.toFixed(2)} €
          </p>

        </div>

        <div className="bg-white/10 rounded-2xl p-6">

          <h3 className="text-2xl mb-2">
            Bebidas
          </h3>

          <p className="text-4xl font-bold">
            {totalBebidas.toFixed(2)} €
          </p>

        </div>

        <div className="bg-white/10 rounded-2xl p-6">

          <h3 className="text-2xl mb-2">
            Personal
          </h3>

          <p className="text-4xl font-bold">
            {totalPersonal.toFixed(2)} €
          </p>

        </div>

      </div>

      <div className="mt-10 border-t border-white/20 pt-8">

        <h3 className="text-5xl font-bold text-yellow-400">

          TOTAL EVENTO:
          {' '}
          {totalEvento.toFixed(2)} €

        </h3>

      </div>

    </div>

  )
}