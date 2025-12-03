import { useState } from "react";

export default function Encuesta({ volver }) {
  const [experiencia, setExperiencia] = useState("");
  const [publicidad, setPublicidad] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = () => {
    if (experiencia && publicidad) {
      setEnviado(true);
    } else {
      alert("Por favor, completa todas las opciones antes de enviar");
    }
  };

  if (enviado) {
    return (
      <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-2xl border border-gray-200 text-center">
        <h2 className="text-2xl font-semibold mb-4">¡Ganaste!</h2>
        <p className="mb-4">%30 OFF en uñas todo DICIEMBRE 💅 Reclamalo haciendo click en el enlace:</p>
        <a
          href="https://wa.me/5491158122365?text=Hola,%20quiero%20reclamar%20mi%2030%25%20de%20descuento"
          target="_blank"
          className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-600 transition-all"
        >
          Reclamar en WhatsApp
        </a>

        <button
          onClick={volver}
          className="mt-4 w-full bg-gray-400 text-white py-2 rounded-xl hover:bg-gray-500 transition-all"
        >
          Cerrar
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-2xl border border-gray-200">
      <h2 className="text-2xl font-semibold mb-4 text-center">Encuesta de Satisfacción</h2>

      <p className="text-gray-600 mb-2">¿Cómo calificarías la experiencia?</p>
      <div className="flex justify-between gap-3 mb-4">
        {["Bueno", "Regular", "Malo"].map((opt) => (
          <div
            key={opt}
            onClick={() => setExperiencia(opt)}
            className={`cursor-pointer px-4 py-2 rounded-lg text-center w-1/3 transition-all transform shadow-md ${
              experiencia === opt
                ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-xl scale-105 -translate-y-1"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {opt}
          </div>
        ))}
      </div>

      <p className="text-gray-600 mb-2">¿Utilizarías esta página para publicitar tu empresa?</p>
      <div className="flex justify-between gap-3 mb-4">
        {["Sí", "No"].map((opt) => (
          <div
            key={opt}
            onClick={() => setPublicidad(opt)}
            className={`cursor-pointer px-4 py-2 rounded-lg text-center w-1/2 transition-all transform shadow-md ${
              publicidad === opt
                ? "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-xl scale-105 -translate-y-1"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {opt}
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!experiencia || !publicidad}
        className="w-full bg-gradient-to-r from-blue-600 to-green-600  text-white py-2 rounded-xl shadow-lg hover:bg-blue-600 transition-all disabled:opacity-50"
      >
        Enviar
      </button>

      <button
        onClick={volver}
        className="mt-4 w-full bg-gradient-to-r from-b to-blue-600 text-white py-2 rounded-xl"
      >
        Cerrar
      </button>
    </div>
  );
}
