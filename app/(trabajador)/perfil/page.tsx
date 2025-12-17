import { User } from "lucide-react"

export default function PerfilPage() {
  return (
    <div className="h-screen w-full flex flex-col px-2 pt-2 pb-4 gap-3 overflow-auto bg-gray-100">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded shadow min-h-[80px]">
        <div className="flex items-center gap-4">
          {/* AVATAR */}
          <div className="relative w-10 h-10 overflow-hidden rounded-full bg-gray-300">
            <svg
              className="absolute w-12 h-12 text-gray-600 -left-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <h1 className="text-4xl font-bold">Mi Perfil</h1>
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
      <div className="flex flex-col gap-3">

        {/* -------- INFORMACIÓN BÁSICA -------- */}
        <div className="w-full bg-white rounded-lg shadow px-4 py-4">
          <h2 className="text-xl font-bold mb-3">Información Básica</h2>

          {/* Avatar grande */}
          <div className="flex flex-col items-center mb-4">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center overflow-hidden">
              <User className="text-white w-7 h-7" />
            </div>

            <button className="mt-3 px-6 py-2 bg-orange-400 rounded-2xl text-sm font-bold hover:bg-orange-300 transition">
              Editar Foto
            </button>
          </div>

          {/* Campos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <p className="font-bold mb-1">Nombre</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm">
                Alberto
              </div>
            </div>

            <div>
              <p className="font-bold mb-1">Apellidos</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm">
                Perez Caceres
              </div>
            </div>

            <div className="md:col-span-2">
              <p className="font-bold mb-1">Correo Electrónico</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm">
                perezcaceres@gmail.com
              </div>
            </div>

            <div>
              <p className="font-bold mb-1">Rol</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm">
                Empresa
              </div>
            </div>

            <div>
              <p className="font-bold mb-1">Teléfono</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm">
                986325741
              </div>
            </div>
          </div>
        </div>

        {/* -------- CONFIGURACIÓN DE SEGURIDAD -------- */}
        <div className="w-full bg-white rounded-lg shadow px-4 py-4">
          <h2 className="text-xl font-bold mb-3">Configuración de Seguridad</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="md:col-span-2">
              <p className="font-bold mb-1">Contraseña Actual</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm h-9" />
            </div>

            <div>
              <p className="font-bold mb-1">Nueva Contraseña</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm h-9" />
            </div>

            <div>
              <p className="font-bold mb-1">Confirmar Nueva Contraseña</p>
              <div className="bg-gray-200 rounded-2xl px-3 py-2 text-sm h-9" />
            </div>
          </div>
        </div>
          {/* Botones */}
          <div className="flex justify-center gap-3 mt-5">
            <button className="px-6 py-2 bg-gray-400 rounded-2xl text-sm font-bold hover:bg-gray-300 transition">
              Cancelar
            </button>
            <button className="px-6 py-2 bg-orange-400 rounded-2xl text-sm font-bold hover:bg-orange-300 transition">
              Guardar Cambios
            </button>
          </div>
      </div>
    </div>
  )
}
