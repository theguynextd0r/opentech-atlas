import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-md border border-slate-300 px-3 py-1 text-sm font-medium"
          >
            Menu
          </button>
          <span className="font-semibold">OpenTech Atlas</span>
        </header>

        <main className="mx-auto max-w-5xl p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}