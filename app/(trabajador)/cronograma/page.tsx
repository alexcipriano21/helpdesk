"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// ================= DATOS DE EJEMPLO =================
const appointments = [
  {
    id: 1,
    date: "2024-10-07",
    time: "10:30 am",
    title: "Falla en Hardware de pc",
    technician: "Luis Fernandez",
    location: "Rojo 1",
    office: "PC Oficina HP",
  },
  {
    id: 2,
    date: "2024-10-07",
    time: "12:30 am",
    title: "Falla en Hardware de pc",
    technician: "Luis Fernandez",
    location: "Rojo 1",
    office: "PC Oficina HP",
  },
  {
    id: 3,
    date: "2024-10-10",
    time: "10:30 am",
    title: "Falla en Hardware de pc",
    technician: "Luis Fernandez",
    location: "Rojo 1",
    office: "PC Oficina HP",
  },
  {
    id: 4,
    date: "2024-10-11",
    time: "10:30 am",
    title: "Falla en Hardware de pc",
    technician: "Luis Fernandez",
    location: "Rojo 1",
    office: "PC Oficina HP",
  },
]

export default function CronogramaPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 9, 1))

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ]

  const dayNames = ["Dom", "Lun", "Mar", "Mier", "Jue", "Vier", "Sab"]

  const getWeekDays = () => {
    const startDate = new Date(2024, 9, 6)
    const days = []

    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      days.push(date)
    }
    return days
  }

  const weekDays = getWeekDays()

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const getAppointmentsForDay = (date: Date) => {
    const dateString = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`

    return appointments.filter((apt) => apt.date === dateString)
  }

  return (
    <div className="h-screen w-full flex flex-col px-2 pt-2 pb-4 gap-3 bg-gray-100 overflow-auto">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded shadow min-h-[80px]">
        <div className="flex items-center gap-3">
          <div>
          <h1 className="text-4xl font-bold">Cronograma de citas</h1>
          <p className="text-3x1 text-gray-400 font-bold mt-1">Gestiona y visualiza toda sus citas programadas</p>
        </div>
      </div>

        <div className="flex items-center gap-4">
          <div className="w-1 h-12 bg-gray-500 rounded" />
          <div className="text-right">
            <p className="font-semibold">J&P PERIFERICOS S.A.C.</p>
            <p className="text-sm text-gray-500">Los Olivos</p>
          </div>
        </div>
      </div>

      {/* ================= CONTENIDO ================= */}
      <div className="bg-white rounded-lg shadow px-6 py-5 flex-1 overflow-auto">

        {/* MES + NAVEGACIÓN */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">
            {monthNames[currentDate.getMonth()]}, {currentDate.getFullYear()}
          </h2>

          <div className="flex gap-2">
            <button
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ChevronLeft className="text-gray-600" />
            </button>
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ChevronRight className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* ================= CALENDARIO ================= */}
        <div className="border rounded-lg overflow-hidden">

          {/* CABECERA DÍAS */}
          <div className="grid grid-cols-7">
            {weekDays.map((day, i) => (
              <div
                key={i}
                className="bg-orange-400 text-white text-center py-3 border-r last:border-r-0"
              >
                <div className="font-bold">{dayNames[day.getDay()]}</div>
                <div className="text-xl font-bold">
                  {String(day.getDate()).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>

          {/* CUERPO */}
          <div className="grid grid-cols-7 min-h-[500px]">
            {weekDays.map((day, i) => {
              const dayAppointments = getAppointmentsForDay(day)

              return (
                <div
                  key={i}
                  className="border-r last:border-r-0 bg-gray-50 p-2"
                >
                  <div className="space-y-2">
                    {dayAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="bg-orange-200 text-black rounded-lg p-3 text-xs hover:bg-orange-100 transition cursor-pointer"
                      >
                        <div className="font-bold mb-1">{apt.title}</div>
                        <div className="font-bold mb-1">{apt.time}</div>
                        <div className="text-gray-500 font-semibold space-y-0.5">
                          <div>{apt.technician}</div>
                          <div>{apt.location}</div>
                          <div>{apt.office}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
