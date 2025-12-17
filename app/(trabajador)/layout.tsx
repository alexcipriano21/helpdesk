import AppSidebar from "./components/app-sidebar"

export default function TrabajadorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen w-screen overflow-hidden">

      {/* SIDEBAR */}
      <AppSidebar />

      {/* CONTENIDO */}
      <main className="flex-1 bg-gray-100 p-2 overflow-hidden">
        {children}
      </main>

    </div>
  )
}
