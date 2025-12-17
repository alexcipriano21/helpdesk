"use client"

import { useState } from "react"
import { Computer, Eye } from "lucide-react"

export default function EquiposPage() {
  const [visiblePassword, setVisiblePassword] = useState<number | null>(null)

  const togglePassword = (index: number) => {
    setVisiblePassword(visiblePassword === index ? null : index)
  }

  return (
    <div className="h-screen w-full flex flex-col px-2 pt-2 pb-2 gap-3 overflow-auto bg-gray-100">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded shadow min-h-[80px]">
        <div className="flex items-center gap-3">
          <Computer size={36} />
          <h1 className="text-4xl font-bold">Equipos</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-1 h-12 bg-gray-500 rounded" />
          <div className="text-right">
            <p className="font-semibold">J&P PERIFERICOS S.A.C.</p>
            <p className="text-sm text-gray-500">Los Olivos</p>
          </div>
        </div>
      </div>

      {/* ================= FILTROS ================= */}
      <div className="bg-white rounded shadow px-4 py-3">
        <h2 className="text-3xl font-bold">Filtros</h2>
        <p className="text-sm text-gray-500 mb-3">
          Selecciona filtros para refinar la búsqueda
        </p>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">

          <div>
            <p className="font-bold text-sm mb-1">ID Equipo</p>
            <input className="w-full bg-gray-200 rounded-xl px-3 py-2 text-sm outline-none" />
          </div>

          <div>
            <p className="font-bold text-sm mb-1">Tipo</p>
            <select className="w-full bg-gray-200 rounded-xl px-3 py-2 text-sm outline-none">
              <option>Todos</option>
              <option>Laptop</option>
              <option>PC</option>
              <option>Impresora</option>
            </select>
          </div>

          <div>
            <p className="font-bold text-sm mb-1">Marca</p>
            <input className="w-full bg-gray-200 rounded-xl px-3 py-2 text-sm outline-none" />
          </div>

          <button className="h-[38px] bg-orange-400 rounded-xl font-bold hover:bg-orange-300 transition">
            Filtrar
          </button>
        </div>
      </div>

      {/* ================= RESULTADOS ================= */}
      <div className="bg-white rounded shadow px-4 py-3 flex-1 mb-2 overflow-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-orange-200 text-left">
              <th className="px-3 py-2 text-center">ID EQUIPO/S-N</th>
              <th className="px-3 py-2 text-center">TIPO</th>
              <th className="px-3 py-2 text-center">MARCA</th>
              <th className="px-3 py-2 text-center">MODELO</th>
              <th className="px-3 py-2 text-center">NONMBRE DEL TRABAJADOR</th>
              <th className="px-3 py-2 text-center">CONTRASEÑA</th>
            </tr>
          </thead>

          <tbody>
            {[
              {
                id: "EQ-001",
                tipo: "Laptop",
                marca: "HP",
                modelo: "EliteBook",
                trabajador: "Juan Perez",
                password: "12345678",
              },
              {
                id: "EQ-002",
                tipo: "PC",
                marca: "Dell",
                modelo: "Optiplex",
                trabajador: "Maria Lopez",
                password: "admin2024",
              },
            ].map((e, i) => (
              <tr key={i} className="border-t">
                <td className="px-3 py-2 text-center">{e.id}</td>
                <td className="px-3 py-2 text-center">{e.tipo}</td>
                <td className="px-3 py-2 text-center">{e.marca}</td>
                <td className="px-3 py-2 text-center">{e.modelo}</td>
                <td className="px-3 py-2 text-center">{e.trabajador}</td>
                <td className="px-3 py-2 text-center">
                  <div className="flex items-center gap-2">
                    <span>
                      {visiblePassword === i ? e.password : "••••••••"}
                    </span>
                    <Eye
                      className="w-4 h-4 cursor-pointer text-gray-500 hover:text-orange-500"
                      onClick={() => togglePassword(i)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
