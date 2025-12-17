import { Calendar, Laptop, Bell, Ticket } from "lucide-react"
import { CircularProgress } from "./components/circular-progress"

export default function DashboardPage() {
  return (
    <div className="h-screen w-full flex flex-col px-2 pt-2 pb-4 gap-3 overflow-auto bg-gray-100">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded shadow min-h-[80px]">
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <div className="flex items-center gap-4">
          <div className="w-1 h-12 bg-gray-500 rounded" />

          <div className="text-right">
            <p className="font-semibold">J&P PERIFERICOS S.A.C.</p>
            <p className="text-sm text-gray-500">Los Olivos</p>
          </div>

          <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
            <Bell size={36} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>

      {/* ================= TARJETAS ================= */}
      <div className="bg-white rounded shadow p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { title: "Tickets Totales", value: 125 },
            { title: "Tickets Abiertos", value: 65 },
            { title: "Tickets Pendientes", value: 30 },
            { title: "Tickets Cerrados", value: 30 },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-orange-200 rounded-2xl p-4 shadow flex flex-col justify-between min-h-[130px]"
            >
              <p className="text-lg font-semibold">{item.title}</p>
              <p className="text-3xl font-bold">{item.value}</p>
              <Ticket size={45} className="self-start" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= SECCIÓN MEDIA ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">

        {/* CRONOGRAMA */}
        <div className="lg:col-span-2 bg-white px-4 py-3 rounded shadow flex flex-col min-h-[300px]">
          <h2 className="font-bold text-3xl mb-4">Cronograma de Citas</h2>

          <div className="flex-1 overflow-auto space-y-3">
            {[
              { titulo: "Falla en Hardware de PC", fecha: "Lunes, 25 Nov", hora: "10:30 AM" },
              { titulo: "Falla en Hardware de Impresora", fecha: "Miércoles, 27 Nov", hora: "12:30 PM" },
              { titulo: "Falla en Hardware de Laptop", fecha: "Viernes, 29 Nov", hora: "8:30 AM" },
            ].map((cita, i) => (
              <div key={i} className="flex justify-between border rounded min-h-[70px]">
                <div className="flex">
                  <div className="w-20 bg-orange-200 flex items-center justify-center rounded-l">
                    <Calendar size={36} />
                  </div>
                  <div className="flex flex-col justify-center px-3">
                    <p className="font-bold text-sm">{cita.titulo}</p>
                    <p className="text-sm text-gray-500">{cita.fecha}</p>
                  </div>
                </div>
                <div className="flex items-center pr-4 text-gray-500">
                  {cita.hora}
                </div>
              </div>
            ))}
          </div>

          <button className="mt-4 self-center px-8 py-3 bg-orange-300 rounded-3xl font-bold">
            Ver más
          </button>
        </div>

        {/* MIS EQUIPOS */}
        <div className="bg-white px-4 py-3 rounded shadow flex flex-col min-h-[300px]">
          <h2 className="font-bold text-3xl text-center mb-4">Mis Equipos</h2>

          <div className="flex-1 overflow-auto space-y-3">
            {["Laptop HP", "Impresora Epson", "PC DEL RC2"].map((t, i) => (
              <div
                key={i}
                className="bg-gray-100 border rounded-2xl px-3 py-2 flex items-center gap-3 min-h-[70px]"
              >
                <div className="w-14 h-14 bg-blue-200 rounded-lg flex items-center justify-center">
                  <Laptop size={34} className="text-blue-500" />
                </div>
                <p className="font-semibold">{t}</p>
              </div>
            ))}
          </div>

          <button className="mt-4 self-center px-8 py-3 bg-orange-300 rounded-3xl font-bold">
            Ver más
          </button>
        </div>
      </div>

            {/* ================= GRAFICOS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-white rounded shadow p-4 min-h-[180px] flex flex-col items-center justify-center">
          <h3 className="italic text-2xl font-semibold mb-3">Tickets en Proceso</h3>
          <CircularProgress percentage={25} />
        </div>
        <div className="bg-white rounded shadow p-4 min-h-[180px] flex flex-col items-center justify-center">
          <h3 className="italic text-2xl font-semibold mb-3">Tickets Resueltos</h3>
          <CircularProgress percentage={80} />
        </div>
      </div>
    </div>
  )
}
