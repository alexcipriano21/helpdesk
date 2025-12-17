"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Calendar, Laptop, User, Ticket, LogOut } from "lucide-react"

export default function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex flex-col border-r bg-white min-h-screen">

      {/* USUARIO */}
      <div className="bg-orange-400 text-white flex flex-col items-center gap-1 p-4">
        <div className="w-16 h-16 bg-white text-orange-400 rounded-full flex items-center justify-center text-3xl font-bold">A</div>
        <p className="text-base font-bold text-white">Alberto Perez</p>
        <span className="text-base text-gray-600 -mt-2">Cliente-Trabajador</span>
      </div>

      {/* MENU */}
      <nav className="flex-1 py-2 space-y-2  text-sm">

        <Link href="/dashboard" className={`flex w-full items-center gap-3 px-6 py-3 transition
          ${pathname === "/dashboard" ? "bg-gray-300 border-l-4 border-orange-400 text-black font-semibold"
            :"bg-white hover:bg-gray-200 border-l-4 border-transparent"}`}>
          <Home size={20}/>Inicio</Link>

        <Link href="/tickets" className={`flex w-full items-center gap-3 px-6 py-3 transition
          ${pathname === "/tickets" ? "bg-gray-300 border-l-4 border-orange-400 text-black font-semibold"
            :"bg-white hover:bg-gray-200 border-l-4 border-transparent"}`}>
          <Ticket size={20}/>Lista de Tickets</Link>

        <Link href="/cronograma" className={`flex w-full items-center gap-3 px-6 py-3 transition
          ${pathname === "/cronograma" ? "bg-gray-300 border-l-4 border-orange-400 text-black font-semibold"
            :"bg-white hover:bg-gray-200 border-l-4 border-transparent"}`}>
          <Calendar size={20}/>Cronograma de citas</Link>

        <Link href="/equipos" className={`flex w-full items-center gap-3 px-6 py-3 transition
          ${pathname === "/equipos" ? "bg-gray-300 border-l-4 border-orange-400 text-black font-semibold"
            :"bg-white hover:bg-gray-200 border-l-4 border-transparent"}`}>
          <Laptop size={20}/>Equipos</Link>
      </nav>

      {/* FOOTER */}
      <div className="py-0 space-y-2 text-sm">

        <Link href="/perfil" className={`flex w-full items-center gap-3 px-6 py-3 transition
          ${pathname === "/perfil" ? "bg-gray-300 border-l-4 border-orange-400 text-black font-semibold"
            :"bg-white hover:bg-gray-200 border-l-4 border-transparent"}`}>
          <User size={20}/>Perfil</Link>

        <button className="flex w-full items-center gap-3 px-6 py-3 transition">
          <LogOut size={20}/>Cerrar Sesión</button>
      </div>

    </aside>
  )
}
