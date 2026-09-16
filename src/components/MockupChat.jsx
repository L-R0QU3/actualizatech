import React from 'react'
import { Bot, User, Send } from 'lucide-react'

const MockupChat = () => {
  const mensajes = [
    { tipo: 'cliente', texto: '¿Tienen turno mañana?' },
    { tipo: 'bot', texto: '¡Hola! Sí, tengo disponible a las 10:00 y 15:00. ¿Cuál prefieres?' },
    { tipo: 'cliente', texto: 'A las 10:00 me sirve' },
    { tipo: 'bot', texto: 'Perfecto, agendado para mañana a las 10:00 ✅' }
  ]

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
      {/* Encabezado tipo chat */}
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-700" style={{ backgroundColor: 'rgba(217, 154, 53, 0.08)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D99A35' }}>
            <Bot size={18} style={{ color: '#12305C' }} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1A1A1A] dark:text-white">Asistente virtual</h4>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-gray-500 dark:text-gray-400">En línea · responde en segundos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Conversación */}
      <div className="p-5 space-y-3" style={{ backgroundColor: '#F9FAFB' }}>
        {mensajes.map((m, i) => (
          <div key={i} className={`flex items-start gap-2 ${m.tipo === 'cliente' ? 'justify-end' : ''}`}>
            {m.tipo === 'bot' && (
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(217, 154, 53, 0.2)' }}>
                <Bot size={14} style={{ color: '#D99A35' }} />
              </div>
            )}
            <div className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
              m.tipo === 'cliente'
                ? 'text-white rounded-br-sm'
                : 'bg-white text-gray-700 rounded-bl-sm border border-gray-100'
            }`}
              style={m.tipo === 'cliente' ? { backgroundColor: '#12305C' } : {}}>
              {m.texto}
            </div>
            {m.tipo === 'cliente' && (
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(18, 48, 92, 0.15)' }}>
                <User size={14} style={{ color: '#12305C' }} />
              </div>
            )}
          </div>
        ))}

        {/* Indicador escribiendo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(217, 154, 53, 0.2)' }}>
            <Bot size={14} style={{ color: '#D99A35' }} />
          </div>
          <div className="flex items-center gap-1 px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-gray-100">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-2">
        <div className="flex-1 px-3 py-2 rounded-full bg-gray-100 dark:bg-gray-700 text-xs text-gray-400 dark:text-gray-500">
          Escribe tu mensaje...
        </div>
        <button className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#D99A35' }}>
          <Send size={14} style={{ color: '#12305C' }} />
        </button>
      </div>
    </div>
  )
}

export default MockupChat