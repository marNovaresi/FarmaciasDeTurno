import { useState } from "react";

// Componentes de los meses
import Enero from "./componentes/enero.jsx";
import Febrero from "./componentes/febrero.jsx";
import Marzo from "./componentes/marzo.jsx";
import Abril from "./componentes/abril.jsx";
import Mayo from "./componentes/mayo.jsx";
import Junio from "./componentes/junio.jsx";
import Julio from "./componentes/julio.jsx";
import Agosto from "./componentes/agosto.jsx";
import Septiembre from "./componentes/septiembre.jsx";
import Octubre from "./componentes/octubre.jsx";
import Noviembre from "./componentes/noviembre.jsx";
import Diciembre from "./componentes/diciembre.jsx";

// Encuesta
import Encuesta from "./componentes/encuesta.jsx";

import "./css/general.css";

export default function App() {
  const [pagina, setPagina] = useState("inicio");

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-25 bg-gradient-to-br from-blue-600 via-white to-green-600">
      {pagina === "inicio" && (
        <>
          <div className=" text-center p-4 rounded-2xl shadow-gray-900 shadow bg-white/80 backdrop-blur-sm border border-gray-50 w-[650px] ">
            <img
               src="/farmacia2.png"
               alt="Logo Farmacia de Turno"
                   className="mx-auto mb-4 w-40 h-40 object-contain animate-spin-slow"
                        />


            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-950 to-blue-600 bg-clip-text text-transparent drop-shadow-[3px_3px_6px_rgba(0,0,0,0.2)]">
              Farmacia de Turno
            </h1>

            <h1 className="text-4xl pt-5 mb-4 text-gray-900 font-semibold drop-shadow">
              Año 2025
            </h1>

            <p className="text-gray-800 mb-6">
              Tablada, V. Insuperable, S. Justo, R. Mejía, L. del Mirador, V. Madero.
            </p>

            {/* --------------------- BOTONES MESES --------------------- */}
            <div className="flex flex-wrap justify-center gap-4">
              <button className="mes-btn" onClick={() => setPagina("enero")}>Enero</button>
              <button className="mes-btn" onClick={() => setPagina("febrero")}>Febrero</button>
              <button className="mes-btn" onClick={() => setPagina("marzo")}>Marzo</button>
              <button className="mes-btn" onClick={() => setPagina("abril")}>Abril</button>
              <button className="mes-btn" onClick={() => setPagina("mayo")}>Mayo</button>
              <button className="mes-btn" onClick={() => setPagina("junio")}>Junio</button>
              <button className="mes-btn" onClick={() => setPagina("julio")}>Julio</button>
              <button className="mes-btn" onClick={() => setPagina("agosto")}>Agosto</button>
              <button className="mes-btn" onClick={() => setPagina("septiembre")}>Septiembre</button>
              <button className="mes-btn" onClick={() => setPagina("octubre")}>Octubre</button>
              <button className="mes-btn" onClick={() => setPagina("noviembre")}>Noviembre</button>
              <button className="mes-btn" onClick={() => setPagina("diciembre")}>Diciembre</button>
            </div>
          </div>

          {/* ---------------- BOTÓN ENCUESTA — FUERA DEL CUADRO ---------------- */}
          <div className="glow-wrapper">
            <button
              onClick={() => setPagina("encuesta")}
              className="mt-7 bg-gradient-to-b from-blue-500 to-blue-700 text-white px-6 py-3 rounded-xl shadow-xl transition-all 
                         flex items-center gap-2 hover:shadow-[0_0_20px_#36b35b,0_0_30px_#36b35b] hover:scale-105"
            >
              📋 Respondé la encuesta y obtené tu regalo
            </button>
          </div>
        </>
      )}

      {/* --------------------- PÁGINAS DE LOS MESES --------------------- */}
      {pagina === "enero" && <Enero volver={() => setPagina("inicio")} />}
      {pagina === "febrero" && <Febrero volver={() => setPagina("inicio")} />}
      {pagina === "marzo" && <Marzo volver={() => setPagina("inicio")} />}
      {pagina === "abril" && <Abril volver={() => setPagina("inicio")} />}
      {pagina === "mayo" && <Mayo volver={() => setPagina("inicio")} />}
      {pagina === "junio" && <Junio volver={() => setPagina("inicio")} />}
      {pagina === "julio" && <Julio volver={() => setPagina("inicio")} />}
      {pagina === "agosto" && <Agosto volver={() => setPagina("inicio")} />}
      {pagina === "septiembre" && <Septiembre volver={() => setPagina("inicio")} />}
      {pagina === "octubre" && <Octubre volver={() => setPagina("inicio")} />}
      {pagina === "noviembre" && <Noviembre volver={() => setPagina("inicio")} />}
      {pagina === "diciembre" && <Diciembre volver={() => setPagina("inicio")} />}

      {/* --------------------- ENCUESTA --------------------- */}
      {pagina === "encuesta" && (
        <div className="w-full flex justify-center mt-10">
          <Encuesta volver={() => setPagina("inicio")} />
        </div>
      )}

  

       </div>
  );
}
