import React from 'react'
import { TrendingUp, ShoppingCart, AlertTriangle } from 'lucide-react'

const MockupDashboard = () => {
  return (
    <div className="w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-gray-800" style={{ backgroundColor: '#0B1220' }}>
      {/* Encabezado tipo navegador */}
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-500 font-mono ml-2">dashboard.actualizatech.cl</span>
        </div>
        <span className="text-[10px] text-gray-500 font-medium">Últimos 30 días</span>
      </div>

      {/* Título */}
      <div className="px-5 pt-5 pb-3">
        <h4 className="text-sm font-bold text-white">Panel de control</h4>
        <p className="text-[10px] text-gray-500 mt-0.5">Resumen de tu negocio</p>
      </div>

      {/* Tarjetas de métricas */}
      <div className="px-5 grid grid-cols-1 gap-3 pb-5">
        {/* Ventas */}
        <div className="p-4 rounded-xl border border-gray-800" style={{ backgroundColor: '#1A2740' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg" style={{ backgroundColor: 'rgba(31, 111, 99, 0.2)' }}>
                <TrendingUp size={14} style={{ color: '#2ac297' }} />
              </div>
              <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Ventas del mes</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(42, 194, 151, 0.15)', color: '#2ac297' }}>
              +12.4%
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-2">$1.2M</p>
        </div>

        {/* Pedidos */}
        <div className="p-4 rounded-xl border border-gray-800" style={{ backgroundColor: '#1A2740' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg" style={{ backgroundColor: 'rgba(217, 154, 53, 0.2)' }}>
                <ShoppingCart size={14} style={{ color: '#D99A35' }} />
              </div>
              <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Pedidos</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(217, 154, 53, 0.15)', color: '#D99A35' }}>
              +8 hoy
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-2">47</p>
        </div>

        {/* Stock bajo */}
        <div className="p-4 rounded-xl border border-gray-800" style={{ backgroundColor: '#1A2740' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg" style={{ backgroundColor: 'rgba(244, 57, 88, 0.2)' }}>
                <AlertTriangle size={14} className="text-red-400" />
              </div>
              <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Stock bajo</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/15 text-red-400">
              Requiere atención
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-2">3 productos</p>
        </div>
      </div>
    </div>
  )
}

export default MockupDashboard