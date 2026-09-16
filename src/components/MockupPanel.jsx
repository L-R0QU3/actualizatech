import React from 'react'
import { MoreVertical, Pencil, Trash2, Plus, FileText } from 'lucide-react'

const MockupPanel = () => {
  const noticias = [
    { id: 1, titulo: 'Nuevo sitio web publicado', fecha: 'Hoy', estado: 'Publicado' },
    { id: 2, titulo: 'Actualización de galería', fecha: 'Ayer', estado: 'Publicado' },
    { id: 3, titulo: 'Cambio de horarios de atención', fecha: 'Hace 3 días', estado: 'Borrador' }
  ]

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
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
        <MoreVertical size={14} className="text-gray-400 dark:text-gray-500" />
      </div>

      {/* Título de sección */}
      <div className="px-5 pt-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText size={16} style={{ color: '#D99A35' }} />
          <h4 className="text-sm font-bold text-[#1A1A1A] dark:text-white">Noticias</h4>
        </div>
        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">{noticias.length} entradas</span>
      </div>

      {/* Lista de noticias */}
      <div className="px-5 pb-4 space-y-2">
        {noticias.map((n) => (
          <div key={n.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-amber-400/50 transition group">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1A1A1A] dark:text-white truncate">{n.titulo}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-gray-400 dark:text-gray-500">{n.fecha}</span>
                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                  n.estado === 'Publicado'
                    ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                }`}>
                  {n.estado}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition">
              <button className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition">
                <Pencil size={14} style={{ color: '#D99A35' }} />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition">
                <Trash2 size={14} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Botón agregar */}
      <div className="px-5 pb-5">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition"
          style={{ backgroundColor: 'rgba(217, 154, 53, 0.1)', color: '#D99A35' }}>
          <Plus size={16} />
          Agregar noticia
        </button>
      </div>
    </div>
  )
}

export default MockupPanel