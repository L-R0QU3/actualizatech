import React from 'react'
import { X, Check } from 'lucide-react'

const Comparison = () => {
  const rows = [
    // ✅ Nueva fila agregada al principio
    {
      aspect: 'Diseño visual',
      actualizatech: 'Distintivo, sin patrones genéricos de plantilla o de IA',
      wordpress: 'Diseños repetidos: mismo layout, mismos colores que miles de otros sitios'
    },
    // Filas existentes
    {
      aspect: 'Panel de administración',
      actualizatech: 'A medida, solo lo que necesitas',
      wordpress: 'Genérico, sobrecargado de opciones'
    },
    {
      aspect: 'Plugins de terceros',
      actualizatech: 'Ninguno — código propio',
      wordpress: 'Decenas, cada uno un riesgo de seguridad'
    },
    {
      aspect: 'Velocidad de carga',
      actualizatech: 'Optimizada desde el diseño',
      wordpress: 'Depende de cuántos plugins se acumulen'
    },
    {
      aspect: 'Mantenimiento de seguridad',
      actualizatech: 'Incluido en Plan Pro',
      wordpress: 'Responsabilidad del cliente, constante'
    },
    {
      aspect: 'Soporte',
      actualizatech: 'Trato directo con quien programó tu sitio',
      wordpress: 'Foros genéricos o terceros'
    },
    {
      aspect: 'Costo de hosting y dominio',
      actualizatech: 'Incluido el primer año (Plan Básico) o sin vencimiento (Plan Pro)',
      wordpress: 'Se contrata aparte, precio variable según proveedor'
    },
    {
      aspect: 'Actualizaciones del sistema',
      actualizatech: 'Automáticas (Plan Pro) o bajo tu control total',
      wordpress: 'Manuales y constantes — cada plugin se actualiza por separado'
    },
    {
      aspect: 'Diseño',
      actualizatech: 'Construido específicamente para tu marca',
      wordpress: 'Plantilla reutilizada por miles de otros sitios'
    },
    {
      aspect: 'Propiedad del sitio',
      actualizatech: 'Dominio y código 100% tuyos desde el día uno',
      wordpress: 'A veces atado al hosting o cuenta del desarrollador original'
    }
  ]

  return (
    <section id="comparativa" className="section-padding bg-[#F1F3F6] dark:bg-surface-dark/60 transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4 border-amber"></span>
          </div>
          <span className="badge-soft">Comparativa</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
            ¿Por qué no es lo mismo que WordPress o una plantilla?
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl shadow-card border border-gray-200 dark:border-gray-700">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-surface-dark/60">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-[#1A1A1A] dark:text-white">Aspecto</th>
                <th className="px-6 py-4 text-sm font-semibold text-teal-600 dark:text-teal-400">Actualizatech</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-500 dark:text-gray-400">WordPress / plantillas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {rows.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-surface-dark/40 transition">
                  <td className="px-6 py-4 text-sm font-medium text-[#1A1A1A] dark:text-white">
                    {row.aspect}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    <span className="flex items-center gap-2">
                      <Check size={16} className="text-teal-500 flex-shrink-0" />
                      {row.actualizatech}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-2">
                      <X size={16} className="text-red-400 flex-shrink-0" />
                      {row.wordpress}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-gray-600 dark:text-gray-300 font-light">
            No pagas por una plantilla que cualquiera puede tener. Pagas por un sistema construido específicamente para tu negocio, y por alguien que responde cuando algo falla.
          </p>
          {/* ✅ Nuevo párrafo agregado */}
          <p className="text-navy dark:text-white font-bold">
            "No hacemos el diseño típico de hoy hecho con IA sin criterio. Cada sitio se piensa para la marca de quien lo va a usar."
          </p>
        </div>
      </div>
    </section>
  )
}

export default Comparison