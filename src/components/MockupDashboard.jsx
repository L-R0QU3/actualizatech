import React from 'react'

const MockupDashboard = () => {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl card-shadow overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="bg-teal dark:bg-gray-900 px-4 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="w-3 h-3 rounded-full bg-amber-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
        </div>
        <span className="text-xs text-white/80 ml-2 font-mono">Dashboard</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded text-center">
            <p className="text-xs text-[#4A4A4A] dark:text-gray-400">Ventas</p>
            <p className="text-lg font-bold text-[#1A1A1A] dark:text-white">$1.2M</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded text-center">
            <p className="text-xs text-[#4A4A4A] dark:text-gray-400">Pedidos</p>
            <p className="text-lg font-bold text-[#1A1A1A] dark:text-white">47</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded text-center">
            <p className="text-xs text-[#4A4A4A] dark:text-gray-400">Stock</p>
            <p className="text-lg font-bold text-[#1A1A1A] dark:text-white">312</p>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-10 text-[#4A4A4A] dark:text-gray-400">Lun</span>
            <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
              <div className="h-full w-3/4 bg-teal rounded"></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-10 text-[#4A4A4A] dark:text-gray-400">Mar</span>
            <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
              <div className="h-full w-1/2 bg-amber rounded"></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-10 text-[#4A4A4A] dark:text-gray-400">Mié</span>
            <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
              <div className="h-full w-4/5 bg-teal rounded"></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-10 text-[#4A4A4A] dark:text-gray-400">Jue</span>
            <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
              <div className="h-full w-2/3 bg-amber rounded"></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-10 text-[#4A4A4A] dark:text-gray-400">Vie</span>
            <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
              <div className="h-full w-full bg-teal rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MockupDashboard