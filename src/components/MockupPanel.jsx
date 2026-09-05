import React, { useState, useEffect } from 'react'
import { 
  Users, Clock, Activity, ChevronRight, MoreVertical, 
  Calendar, DollarSign, CheckCircle, Circle,
  FileText, Zap
} from 'lucide-react'

const MockupPanel = () => {
  const [status, setStatus] = useState('Pendiente')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(prev => {
        if (prev === 'Pendiente') {
          setProgress(100)
          return 'Aceptada'
        } else {
          setProgress(0)
          return 'Pendiente'
        }
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
      {/* Encabezado tipo navegador */}
      <div className="bg-gray-50 dark:bg-gray-700/50 px-5 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-mono ml-2">panel.actualizatech.cl</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Online</span>
          <MoreVertical size={14} className="text-gray-400 dark:text-gray-500" />
        </div>
      </div>

      {/* Badge CLIENTE PREMIUM anclado dentro de la tarjeta */}
      <div className="absolute -top-2 -right-2 bg-navy dark:bg-white text-white dark:text-navy text-[8px] font-bold px-2 py-0.5 rounded-full border border-white/20 z-10">
        CLIENTE PREMIUM
      </div>

      {/* Contenido */}
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-mono tracking-wider uppercase flex items-center gap-2">
              <FileText size={12} />
              Cotización #4821
            </p>
            <h4 className="text-lg font-bold text-[#1A1A1A] dark:text-white mt-0.5 flex items-center gap-2">
              Colegio San Andrés
              <span className="text-[10px] font-normal text-gray-400 dark:text-gray-500 font-mono">· PRO</span>
            </h4>
          </div>
          <span className={`
            px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-500
            ${status === 'Pendiente' 
              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' 
              : 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
            }
          `}>
            {status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
              <DollarSign size={14} className="text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-[9px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">Monto</p>
              <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">$1.280.000</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
              <Calendar size={14} className="text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <p className="text-[9px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">Fecha</p>
              <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">12/12/2026</p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500">
            <span className="font-medium">Progreso</span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="w-full h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-teal-500 dark:from-amber-500 dark:to-teal-400 transition-all duration-1000 ease-in-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider mb-2 flex items-center gap-2">
            <Zap size={12} />
            Etapas del proyecto
          </p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs">
              <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
              <span className="text-gray-500 dark:text-gray-400">Brief inicial</span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 ml-auto font-mono">Completado</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
              <span className="text-gray-500 dark:text-gray-400">Wireframes</span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 ml-auto font-mono">Completado</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Circle size={12} className="text-amber-400 flex-shrink-0" />
              <span className="text-gray-500 dark:text-gray-400 font-medium">Desarrollo</span>
              <span className="text-[10px] text-amber-400 ml-auto font-mono">En curso</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Circle size={12} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
              <span className="text-gray-400 dark:text-gray-500">Testing</span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 ml-auto font-mono">Pendiente</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <div className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-300 border-2 border-white dark:border-gray-800">
                LR
              </div>
              <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-[10px] font-bold text-teal-600 dark:text-teal-300 border-2 border-white dark:border-gray-800">
                CP
              </div>
            </div>
            <span className="text-[10px] text-gray-400 dark:text-gray-500">
              <span className="font-medium text-gray-500 dark:text-gray-300">2</span> comentarios recientes
            </span>
          </div>
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400 cursor-pointer hover:underline flex items-center gap-1">
            Ver detalles
            <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </div>
  )
}

export default MockupPanel