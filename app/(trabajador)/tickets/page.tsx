import { Ticket } from "lucide-react"

export default function TicketsPage() {
  return (
    <div className="h-screen w-full flex flex-col px-2 pt-2 pb-2 gap-3 overflow-auto bg-gray-100">
    {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded shadow min-h-[80px]">
        <div className="flex items-center gap-3">
          <Ticket size={36} />
          <h1 className="text-4xl font-bold">Lista de Tickets</h1>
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
  {/* TÍTULO + BOTÓN */}
  <div className="flex items-center justify-between mb-1">
    <h2 className="text-3xl font-bold">Filtros</h2>

    <button className="h-[38px] bg-orange-400 rounded-xl font-bold hover:bg-orange-300 transition px-6">
      Filtrar
    </button>
  </div>

      {/* TEXTO DESCRIPTIVO */}
      <p className="text-sm text-gray-500 mb-3">
        Selecciona filtros para refinar la búsqueda
      </p>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
          

          <div>
            <p className="font-bold text-sm mb-1">PIN de Ticket</p>
            <input className="w-full bg-gray-200 rounded-xl px-3 py-2 text-sm outline-none" />
          </div>

          <div>
            <p className="font-bold text-sm mb-1">Estado</p>
            <select className="w-full bg-gray-200 rounded-xl px-3 py-2 text-sm outline-none">
              <option>En Progreso</option>
              <option>Cerrado</option>
              <option>Pendiente</option>
            </select>
          </div>

          <div>
            <p className="font-bold text-sm mb-1">Fecha</p>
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
              <th className="px-3 py-2 text-center">PIN de Ticket</th>
              <th className="px-3 py-2 text-center">TIPO DE INCIDENTE</th>
              <th className="px-3 py-2 text-center">ESTADO</th>
              <th className="px-3 py-2 text-center">TRABAJADOR</th>
              <th className="px-3 py-2 text-center">EQUIPO</th>
              <th className="px-3 py-2 text-center">SOPORTE</th>
              <th className="px-3 py-2 text-center">MODALIDAD DE ATENCION</th>
              <th className="px-3 py-2 text-center">FECHA DE CREACION</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                id: "01009",
                tipo: "Laptop",
                estado: "",
                trabajador: "HP",
                equipo: "",
                soporte: "",
                modalidad: "EliteBook",
                fecha: "",
              },
              {
                id: "01008",
                tipo: "Laptop",
                estado: "",
                trabajador: "HP",
                equipo: "",
                soporte: "",
                modalidad: "EliteBook",
                fecha: "",
              },
            ].map((e, i) => (
              <tr key={i} className="border-t">
                <td className="px-3 py-2 text-center">{e.id}</td>
                <td className="px-3 py-2 text-center">{e.tipo}</td>
                <td className="px-3 py-2 text-center">{e.estado}</td>
                <td className="px-3 py-2 text-center">{e.trabajador}</td>
                <td className="px-3 py-2 text-center">{e.equipo}</td>
                <td className="px-3 py-2 text-center">{e.soporte}</td>
                <td className="px-3 py-2 text-center">{e.modalidad}</td>
                <td className="px-3 py-2 text-center">{e.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
  );
}
