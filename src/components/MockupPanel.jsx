import React from 'react'

const MockupPanel = () => {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl card-shadow overflow-hidden border border-gray-100 dark:border-gray-700 transition-shadow">
      <div className="bg-teal dark:bg-gray-900 px-4 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="w-3 h-3 rounded-full bg-amber-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
        </div>
        <span className="text-xs text-white/80 ml-2 font-mono">Panel de administración</span>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-[#1A1A1A] dark:text-white text-sm">Cotizaciones</h4>
          <span className="badge text-xs bg-amber/10 text-amber px-2 py-0.5 rounded-full">3 pendientes</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
            <div>
              <p className="font-semibold text-sm text-[#1A1A1A] dark:text-white">Cliente A</p>
              <p className="text-xs text-[#4A4A4A] dark:text-gray-400">$450.000 · 2 páginas</p>
            </div>
            <span className="badge bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 px-2 py-0.5 rounded-full text-xs">Aceptada</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
            <div>
              <p className="font-semibold text-sm text-[#1A1A1A] dark:text-white">Cliente B</p>
              <p className="text-xs text-[#4A4A4A] dark:text-gray-400">$220.000 · Landing</p>
            </div>
            <span className="badge bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 px-2 py-0.5 rounded-full text-xs">Pendiente</span>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-sm text-[#1A1A1A] dark:text-white">Cliente C</p>
              <p className="text-xs text-[#4A4A4A] dark:text-gray-400">$800.000 · Sistema</p>
            </div>
            <span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-0.5 rounded-full text-xs">Revisión</span>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button className="text-xs bg-teal text-white px-3 py-1 rounded-full font-semibold hover:bg-teal/90 transition">+ Nueva cotización</button>
        </div>
      </div>
    </div>
  )
}

export default MockupPanel