import React, { useState } from "react";

 
export default function Julio({volver}) {

  const [diaActivo, setDiaActivo] = useState(null);

  // Datos EXACTOS tal como los pegaste (texto sin cambios)
  const dias = [
    { dia: 1, farmacias: [
           { nombre: "GALER.", dir: "L. De La Torre 508,", tel: "4453-0521.", wp: "1154921244." },
      { nombre: "DR. SALUD.", dir: "Av. Villegas 497,", tel: "4482-5454." },
      { nombre: "FARMACIA MAD.", dir: "Larrea 2245,", tel: "6086-5041,", wp: "1162530568." }
    ]},
    { dia: 2, farmacias: [
           { nombre: "MARIN.", dir: "Av. San Martin 1436,", tel: "7079-0303." },
      { nombre: "OMAR.", dir: "A. Palacios 3989,", tel: "4652-3129,", wp: "1132632336." }
    ]},
    { dia: 3, farmacias: [
           { nombre: "PONPREI.", dir: "Gral. Acha 410,", tel: "4028-2900." },
      { nombre: "POU.", dir: "Av. San Martin 3900,", tel: "4652-6411,", wp: "1135829577." }
    ]},
    { dia: 4, farmacias: [
      { nombre: "BER.", dir: "Av. Crovara 3508,", tel: "4699-8988." },
      { nombre: "FERNANDEZ", dir: "Olleros 335,", tel: "4652-6331." },
      { nombre: "BRIKMAN.", dir: "Balcarce 1197,", tel: "4653-0355 / 3805.", wp: "1153400393." }
    ]},
    { dia: 5, farmacias: [
            { nombre: "LOS ANGELES.", dir: "Av. Crovara 801,", tel: "4652-6220,", wp: "1132105999." },
      { nombre: "BARBERO.", dir: "Alberti 1769,", wp: "1132155225." },
      { nombre: "GIORGETTI.", dir: "Av. Mosconi 725,", tel: "4657-6398." }
    ]},
    { dia: 6, farmacias: [
           { nombre: "BER.", dir: "Av. Crovara 3508,", tel: "4699-8988." },
      { nombre: "FERNANDEZ", dir: "Olleros 335,", tel: "4652-6331." },
      { nombre: "BRIKMAN.", dir: "Balcarce 1197,", tel: "4653-0355 / 3805.", wp: "1153400393." }
    ]},
    { dia: 7, farmacias: [
            { nombre: "CHICLANA.", dir: "Chiclana 1044,", tel: "4652-7602." },
      { nombre: "JM.de Rosas.", dir: "JM. de Rosas 2238." },
      { nombre: "SUAREZ.", dir: "Sto. Cabral 730,", tel: "4669-2743." }
    ]},
    { dia: 8, farmacias: [
           { nombre: "MILANESI.", dir: "Av. Crovara 3147,", tel: "4652-7795. 6061-5164.", wp: "1144391466." },
      { nombre: "KURK.", dir: "Gral. Paz 13501,", tel: "4652-3909." },
      { nombre: "DEL PUEBLO.", dir: "Av. JM. de Rosas 523,", tel: "4699-0180.", wp: "1133588234." }
    ]},
    { dia20: 9, farmacias: [
            { nombre: "CORNEO.", dir: "Av. San Martin 5230,", tel: "4454-9657. 3722-8190.", wp: "1154918569." },
      { nombre: "FAIG.", dir: "Av. Eva Peron 313,", tel: "4488-1231." }
    ]},
    { dia: 10, farmacias: [
            { nombre: "DI PRISA.", dir: "Av. Crovara 4389,", tel: "4699-6599.", wp: "1156201783." },
      { nombre: "CEJAS.", dir: "Av. San Martin 2133,", tel: "4651-5817.", wp: "1127639539." }
    ]},
    { dia: 11, farmacias: [
           { nombre: "VALDEZ.", dir: "Av. Crovara 2371,", tel: "2072-6977.", wp: "1166589817." },
      { nombre: "NUEVA CINTO.", dir: "Av. Mosconi 1899,", tel: "44441-4975,", wp: "1123599919." }
    ]},
    { dia: 12, farmacias: [
            { nombre: "NOTARIO.", dir: "Av. Crovara 1134,", tel: "2062-6993.", wp: "1135121125." },
      { nombre: "DOMINGUEZ.", dir: "Gascon 608,", tel: "4652-9137." },
      { nombre: "CALDARELLI", dir: "Av. San Martin 1631,", tel: "4654-3802,.", wp: "1162328853." }
    ]},
    { dia: 13, farmacias: [
            { nombre: "FARMILY.", dir: "Bolivar 4396,", tel: "4454-5863. 2144-9026." },
      { nombre: "CHIOVINO.", dir: "Salcedo 792,", tel: "4652-0332." },
      { nombre: "MARCOLIN.", dir: "Av. San Martin 2799,", tel: "4651-0477." }
    ]},
    { dia: 14, farmacias: [
            { nombre: "GANBATTE.", dir: "Brandsen 4257,", tel: "4651-3185." },
      { nombre: "SEGURADO.", dir: "Av. Mosconi 1619,", tel: "4651-2620.", wp: "1164893018." }
    ]},
    { dia: 15, farmacias: [
            { nombre: "LENTINI.", dir: "Pte. Peron 4159,", tel: "4484-9461." },
      { nombre: "FARMAFLOW.", dir: "Av. Diaz Velez 1999,", tel: "2107-3301." },
      { nombre: "ABREU.", dir: "Av. J M Rosas 1088,", wp: "1170305438." }
    ]},
    { dia: 16, farmacias: [
           { nombre: "GALER.", dir: "L. De La Torre 508,", tel: "4453-0521.", wp: "1154921244." },
      { nombre: "DR. SALUD.", dir: "Av. Villegas 497,", tel: "4482-5454." },
      { nombre: "FARMACIA MAD.", dir: "Larrea 2245,", tel: "6086-5041,", wp: "1162530568." }
    ]},
    { dia: 17, farmacias: [
            { nombre: "MARIN.", dir: "Av. San Martin 1436,", tel: "7079-0303." },
      { nombre: "OMAR.", dir: "A. Palacios 3989,", tel: "4652-3129,", wp: "1132632336." }
    ]},
    { dia: 18, farmacias: [
            { nombre: "PONPREI.", dir: "Gral. Acha 410,", tel: "4028-2900." },
      { nombre: "POU.", dir: "Av. San Martin 3900,", tel: "4652-6411,", wp: "1135829577." }
    ]},
    { dia: 19, farmacias: [
            { nombre: "NUEVA CROVARA.", dir: "Av, Crovara 1391,", tel: "4454-9700,", wp: "1125946295." },
      { nombre: "SINNI.", dir: "Carlos Pellegrini 431,", tel: "4657-5291,", wp: "1133514253." }
    ]},
    { dia: 20, farmacias: [
            { nombre: "LOS ANGELES.", dir: "Av. Crovara 801,", tel: "4652-6220,", wp: "1132105999." },
      { nombre: "BARBERO.", dir: "Alberti 1769,", wp: "1132155225." },
      { nombre: "GIORGETTI.", dir: "Av. Mosconi 725,", tel: "4657-6398." }
    ]},
    { dia: 21, farmacias: [
            { nombre: "BER.", dir: "Av. Crovara 3508,", tel: "4699-8988." },
      { nombre: "FERNANDEZ", dir: "Olleros 335,", tel: "4652-6331." },
      { nombre: "BRIKMAN.", dir: "Balcarce 1197,", tel: "4653-0355 / 3805.", wp: "1153400393." }
    ]},
    { dia: 22, farmacias: [
            { nombre: "CHICLANA.", dir: "Chiclana 1044,", tel: "4652-7602." },
      { nombre: "JM.de Rosas.", dir: "JM. de Rosas 2238." },
      { nombre: "SUAREZ.", dir: "Sto. Cabral 730,", tel: "4669-2743." }
    ]},
    { dia: 23, farmacias: [
           { nombre: "MILANESI.", dir: "Av. Crovara 3147,", tel: "4652-7795. 6061-5164.", wp: "1144391466." },
      { nombre: "KURK.", dir: "Gral. Paz 13501,", tel: "4652-3909." },
      { nombre: "DEL PUEBLO.", dir: "Av. JM. de Rosas 523,", tel: "4699-0180.", wp: "1133588234." }
    ]},
    { dia: 24, farmacias: [
            { nombre: "CORNEO.", dir: "Av. San Martin 5230,", tel: "4454-9657. 3722-8190.", wp: "1154918569." },
      { nombre: "FAIG.", dir: "Av. Eva Peron 313,", tel: "4488-1231." }
    ]},
    { dia: 25, farmacias: [
           { nombre: "VALDEZ.", dir: "Av. Crovara 2371,", tel: "2072-6977.", wp: "1166589817." },
      { nombre: "NUEVA CINTO.", dir: "Av. Mosconi 1899,", tel: "44441-4975,", wp: "1123599919." }
    ]},
    { dia: 26, farmacias: [
      { nombre: "FARMILY.", dir: "Bolivar 4396,", tel: "4454-5863. 2144-9026." },
      { nombre: "CHIOVINO.", dir: "Salcedo 792,", tel: "4652-0332." },
      { nombre: "MARCOLIN.", dir: "Av. San Martin 2799,", tel: "4651-0477." }
    ]},
    { dia: 27, farmacias: [
            { nombre: "NOTARIO.", dir: "Av. Crovara 1134,", tel: "2062-6993.", wp: "1135121125." },
      { nombre: "DOMINGUEZ.", dir: "Gascon 608,", tel: "4652-9137." },
      { nombre: "CALDARELLI", dir: "Av. San Martin 1631,", tel: "4654-3802,.", wp: "1162328853." }
    ]},
    { dia: 28, farmacias: [
            { nombre: "FARMILY.", dir: "Bolivar 4396,", tel: "4454-5863. 2144-9026." },
      { nombre: "CHIOVINO.", dir: "Salcedo 792,", tel: "4652-0332." },
      { nombre: "MARCOLIN.", dir: "Av. San Martin 2799,", tel: "4651-0477." }
    ]},
    { dia: 29, farmacias: [
            { nombre: "GANBATTE.", dir: "Brandsen 4257,", tel: "4651-3185." },
      { nombre: "SEGURADO.", dir: "Av. Mosconi 1619,", tel: "4651-2620.", wp: "1164893018." }
    ]},
    { dia: 30, farmacias: [
            { nombre: "LENTINI.", dir: "Pte. Peron 4159,", tel: "4484-9461." },
      { nombre: "FARMAFLOW.", dir: "Av. Diaz Velez 1999,", tel: "2107-3301." },
      { nombre: "ABREU.", dir: "Av. J M Rosas 1088,", wp: "1170305438." }
    ]},
    { dia: 31, farmacias: [
            { nombre: "GALER.", dir: "L. De La Torre 508,", tel: "4453-0521.", wp: "1154921244." },
      { nombre: "DR. SALUD.", dir: "Av. Villegas 497,", tel: "4482-5454." },
      { nombre: "FARMACIA MAD.", dir: "Larrea 2245,", tel: "6086-5041,", wp: "1162530568." }
    ]},
  ];

  
  // Helpers
  const mapsLink = (address) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const cleanNumber = (s) => {
    if (!s) return "";
    // extrae dígitos y quita puntos/comas/slashes
    const digits = s.replace(/\D/g, "");
    return digits;
  };

  // Octubre 2025: primer día (0=Domingo ... 3=Miércoles)
  const firstDayIndex = new Date(2025, 6, 1).getDay();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-10 relative">
    <button onClick={volver} className="absolute top-5 left-5 bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition">
      ← Volver
    </button> 

    
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center text-blue-900 mb-6">
          Julio 2025
        </h1>

        {/* Encabezados de días */}
        <div className="grid grid-cols-7 text-center font-semibold text-blue-700 mb-2">
          <div>Dom</div>
          <div>Lun</div>
          <div>Mar</div>
          <div>Mié</div>
          <div>Jue</div>
          <div>Vie</div>
          <div>Sáb</div>
        </div>

        {/* Calendario */}
        <div className="grid grid-cols-7 gap-3">
          {/* celdas vacías hasta el primer día */}
          {Array.from({ length: firstDayIndex }).map((_, i) => (
            <div key={"empty-" + i} className="h-28"></div>
          ))}

          {dias.map((d) => (
            <div
              key={d.dia}
              onClick={() => setDiaActivo(d)}
              className="relative bg-white border border-blue-100 rounded-xl p-3 h-28 shadow-sm hover:shadow-blue-600 transition cursor-pointer"
            >
              <div className="text-right font-bold text-blue-800">{d.dia}</div>
            </div>
          ))}
        </div>
          <div className="mt-6 text-center">
          <p className="bg-blue-600 inline-block px-2 rounded-2xl">Feriado</p>
        </div>
        <p className="mt-6 text-center text-gray-600 text-sm">
          * Para cualquier día, feriado o no, los turnos comienzan a las 8.30 hs. del día asignado y finalizan a las 8.30 hs. del día siguiente *
        </p>
      </div>

      {/* Modal centrado */}
      {diaActivo && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setDiaActivo(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-xl relative mx-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDiaActivo(null)}
              className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-gray-800 font-bold"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">
              Día {diaActivo.dia}
            </h2>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {diaActivo.farmacias.map((f, idx) => (
                <div
                  key={idx}
                  className="p-3 border-l-4 border-blue-200 bg-blue-50/30 rounded hover:bg-blue-100 transition"
                >
                  <div className="font-semibold text-gray-800">{f.nombre}</div>

                  <div className="text-sm">
                    <a
                      href={mapsLink(f.dir)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      📍 {f.dir}
                    </a>
                  </div>

                  {f.tel && (
                    <div className="text-sm">
                      <a href={`tel:${cleanNumber(f.tel)}`} className="hover:text-gray-800">
                        📞 {f.tel}
                      </a>
                    </div>
                  )}

                  {f.wp && (
                    <div className="text-sm">
                      <a
                        href={`https://wa.me/54${cleanNumber(f.wp)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-600 hover:underline"
                      >
                        💬 WhatsApp: {f.wp}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    
  );
  
}
