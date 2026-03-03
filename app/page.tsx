import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 to-teal-100 flex items-center justify-center p-4">
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md">
      
      {/* Título */}
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        🍅 Pomodoro Flow
      </h1>
      
      {/* Selector de tipo */}
      <div className="flex justify-center gap-2 mb-8">
        <button className="px-4 py-2 rounded-full text-sm font-medium bg-rose-500 text-white shadow-md">
          Pomodoro
        </button>
        <button className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200">
          Descanso
        </button>
        <button className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200">
          Largo
        </button>
      </div>
      
      {/* Temporizador circular */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        {/* Círculo exterior animado */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 to-teal-400 animate-pulse"></div>
        
        {/* Círculo interior blanco */}
        <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
          <span className="text-5xl font-bold text-gray-800">
            25:00
          </span>
        </div>
        
        {/* Progreso circular (decorativo) */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="rgba(244, 63, 94, 0.2)"
            strokeWidth="4"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="#f43f5e"
            strokeWidth="4"
            strokeDasharray="753.6"
            strokeDashoffset="188.4"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
      </div>
      
      {/* Botones de control */}
      <div className="flex justify-center gap-4 mb-6">
        <button className="px-6 py-3 rounded-full font-semibold text-white bg-teal-500 hover:bg-teal-600 transition-all transform hover:scale-105 shadow-md">
          ▶️ Iniciar
        </button>
        
        <button className="px-6 py-3 rounded-full font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all shadow-md">
          🔄 Reset
        </button>
      </div>
      
      {/* Estadísticas */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-gray-50/80 p-3 rounded-xl">
          <p className="text-xs text-gray-500 mb-1">Completados</p>
          <p className="text-xl font-bold text-rose-500">12</p>
        </div>
        
        <div className="bg-gray-50/80 p-3 rounded-xl">
          <p className="text-xs text-gray-500 mb-1">Enfoque</p>
          <p className="text-xl font-bold text-teal-500">5h</p>
        </div>
        
        <div className="bg-gray-50/80 p-3 rounded-xl">
          <p className="text-xs text-gray-500 mb-1">Racha</p>
          <p className="text-xl font-bold text-amber-500">3 🔥</p>
        </div>
      </div>
      
      {/* Nota informativa */}
      <p className="text-center text-xs text-gray-400 mt-6">
        ⏱️ Versión estática - Próximamente con temporizador interactivo
      </p>
    </div>
  </div>
);
  
}