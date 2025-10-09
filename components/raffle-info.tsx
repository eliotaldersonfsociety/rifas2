'use client'

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function RaffleInfo() {
  return (
    <div className="mb-8">
      {/* Título y descripción */}
      <div className="text-center mb-8">
        <div className="p-[1px] rounded-full bg-white/10 inline-block mb-4 shadow-lg">
          <div className="bg-stone/10 w-fit text-xs text-white py-3 px-6 rounded-full flex items-center space-x-2">
            <img
              src="/tiempo.png"
              alt="Reloj"
              className="w-6 h-6"
            />
            <span>
              Hora y Fecha al vender el <b>50%</b>
            </span>
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-white to-white mb-4 drop-shadow-lg">
          ¡700 USD directamente a tus manos!
        </h1>
        <p className="text-balance max-w-sm md:max-w-2xl mx-auto mb-0 text-center text-white">
          Compra 1 ticket por 10$ y espera el sorteo para que seas el feliz ganador.
        </p>
      </div>

      {/* Luces decorativas */}
      <section className="relative">
        <img
          src="/lighta.webp"
          alt="Un haz de luz en forma de curva"
          className="pointer-events-none absolute w-[390px] left-[-160px] h-auto object-contain top-0 md:h-screen md:w-auto md:-top-[110px] md:-left-[420px]"
        />
        <img
          src="/lighta.webp"
          alt="Un haz de luz en forma de curva"
          className="hidden md:block pointer-events-none absolute w-auto -right-[570px] z-10 aspect-[387/434]"
        />
      </section>

      {/* Botón de compra */}
      <div className="flex justify-center mb-6">
  <div className="relative p-[3px] rounded-2xl overflow-hidden">
    <div className="absolute inset-0 bg-white/10 bg-[length:200%_200%] animate-gradient rounded-2xl"></div>
    
    <Button
      className="
        relative z-10 
        bg-gradient-to-tr from-pink-500 to-yellow-500 
        text-white font-bold 
        text-2xl 
        px-10 py-5 
        rounded-2xl 
        shadow-[0_0_30px_rgba(255,255,255,0.2)] 
        hover:scale-105 
        hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] 
        transition-all duration-500
      "
    >
      ¡Comprar boletos!
    </Button>
  </div>
</div>


      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* Tarjeta 1: Imagen de la promo */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative bg-white p-4 rounded-2xl shadow-2xl">
            <img
              src="/klr0.jpeg"
              alt="promocion rifa 700USD"
              className="w-full rounded-xl shadow-lg"
            />
            <div className="absolute top-6 left-6 bg-purple-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
              </span>
              <span>¡ÚLTIMOS DÍAS!</span>
            </div>
          </div>
        </div>

        {/* Tarjeta 2: Detalles del premio */}
        <div className="p-[1px] rounded-xl bg-white/10">
          <Card className="bg-white/10 backdrop-blur-md text-white p-6 shadow-2xl rounded-xl border border-white/10">
            <h3 className="font-black text-2xl mb-3 flex items-center">
              <img
                src="/calvo.gif"
                alt="Carro en rifa"
                className="w-40 h-28 object-cover rounded-lg border-4 border-white shadow-lg transform rotate-3"
              />
              <span className="ml-4 text-light">
                ¡POR SOLO $10 USD PUEDE SER{" "}
                <b className="text-yellow-400 text-6xl">TUYO!</b>
              </span>
            </h3>
            <p className="text-lg">
              "Antes era una moto KLR-650… ¡ahora el premio es dinero real!
              Sí, escuchaste bien: <b>700 USD</b> en efectivo pueden ser tuyos.
              Imagina todo lo que podrías hacer: mejorar tu moto, invertir en tu negocio, darte ese gusto pendiente o simplemente tener un respiro económico. 💰"
            </p>
            <p className="text-yellow-200 font-bold text-2xl mt-2">
              🎉 No hay letra pequeña ni complicaciones
solo tú, la suerte y 700 USD esperándote
            </p>
          </Card>
        </div>

        {/* Tarjeta 3: Video de YouTube (optimizado) */}
        <div id="video-container" className="relative w-full aspect-[9/16] md:aspect-video cursor-pointer group">
          {/* Miniatura de YouTube (nocookie) */}
          <img
            src="https://img.youtube.com/vi/nQ1UXpkc5BA/hqdefault.jpg"
            alt="Video promocional de la rifa - 700USD"
            loading="lazy"
            className="w-full h-full object-cover rounded-xl shadow-lg border-4 border-white transition-transform duration-300 group-hover:scale-105"
          />

          {/* Botón de Play superpuesto */}
          <button
            aria-label="Reproducir video promocional de la rifa"
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          >
            <div className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-white"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>

          {/* Contenedor oculto para cargar el iframe al hacer clic */}
          <div className="absolute inset-0 hidden" id="youtube-player-container">
            <iframe
              className="w-full h-full rounded-xl shadow-lg border-4 border-white"
              src="https://www.youtube-nocookie.com/embed/nQ1UXpkc5BA?autoplay=1&modestbranding=1"
              title="Video promocional de la rifa"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Tarjeta 4: Premios */}
        <div className="p-[1px] rounded-xl bg-white/10">
          <Card className="bg-white/10 backdrop-blur-md text-white p-6 shadow-xl rounded-xl border border-white/10">
            <div className="space-y-3 text-lg">
              <div className="text-center mb-8">
                <div className="p-[1px] rounded-full bg-stone/10 inline-block mb-4 shadow-lg">
                  <div className="bg-white/10 w-fit text-sm text-white py-3 px-6 rounded-full flex items-center space-x-2">
                    <img
                      src="/sorpresas.png"
                      alt="Premios"
                      className="w-6 h-6"
                    />
                    <span>
                      <b>Premios</b>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <img
                  src="/1.png"
                  alt="Primer premio"
                  className="w-8 h-8"
                />
                <span className="font-bold text-white">700 USD en efectivo</span>
              </div>
              
              
              
              
            </div>
            <div className="bg-[linear-gradient(270deg,#ec4899,#facc15,#60a5fa,#22c55e,#ec4899)] bg-[length:200%_200%] animate-gradient rounded-xl mt-4 p-3">
              <p className="text-stone-900 font-bold text-center">
                ¿Si estoy en otro pais?
              </p>
              <p className="text-stone-900 font-light text-center">
                💥 ¡Te entregamos <b className="font-bold text-white">700 USD</b> en efectivo! 💥
Si estás en Estados Unidos (Florida) 🇺🇸, te lo llevamos hasta la puerta de tu casa.
Y si estás en Colombia, Ecuador, Chile o cualquier parte del mundo 🌍, te enviamos tu dinero con transferencia inmediata 💴.

💸 Sin rodeos, sin excusas, sin trucos.
Solo 700 USD reales, entregados directamente al ganador.

🔥 ¡Participa ahora y conviértete en el próximo ganador de los 700 USD en efectivo!🔥
              </p>
            </div>
          </Card>
        </div>

        {/* Tarjeta 5: Promoción especial */}
        <div className="p-[1px] rounded-xl bg-[linear-gradient(to_right,_#ec4899,_#facc15,_#60a5fa,_#22c55e)]">
          <Card className="bg-gradient-to-r from-violet-500 to-purple-500 text-black p-6 shadow-xl border-0 rounded-xl">
            <div className="text-center">
              <p className="font-black text-xl mb-2 text-white">
                ¡TU OPORTUNIDAD DE GANAR 700 USD ha llegado!
              </p>
              <p className="font-light text-base mb-2 text-white">
                Compra tu boleto y participa por <b className="font-bold">700 dólares</b> en efectivo, entregados directamente al ganador.<br/><br/>
                Sin sorteos falsos ni rodeos: si ganas, recibes tu dinero donde estés, ya sea con entrega en persona en Florida o por transferencia internacional.
              </p>
            </div>
          </Card>
        </div>

        {/* Tarjeta 6: Reglas */}
        <div className="p-[1px] rounded-xl bg-transparent">
          <Card className="bg-white/10 backdrop-blur-md text-white p-6 shadow-2xl rounded-xl border border-white/10">
            <div className="space-y-3 text-xs">
              <p className="flex items-start space-x-2">
                <img
                  src="/uno.png"
                  alt="uno"
                  className="w-8 h-8"
                />
                <span>
                  Después de 24 horas recibirás tus boletos verificados,
                  siempre que la transferencia sea correcta.
                </span>
              </p>
              <p className="flex items-start space-x-2">
                <img
                  src="/dos.png"
                  alt="dos"
                  className="w-8 h-8"
                />
                <span>
                  ¡Participa desde cualquier parte del mundo! Si resultas
                  ganador, recibirás tu premio en efectivo, estés donde estés.
                </span>
              </p>
              <p className="flex items-start space-x-2">
                <img
                  src="/tres.png"
                  alt="tres"
                  className="w-8 h-8"
                />
                <span>
                  La fecha del sorteo se anunciará cuando se haya vendido el
                  50% de las boletas.
                </span>
              </p>
              <p className="flex items-start space-x-2">
                <img
                  src="/cuatro.png"
                  alt="cuatro"
                  className="w-8 h-8"
                />
                <span>
                  ¡Si llegamos al 100% de boletas vendidas antes de tiempo,
                  adelantamos la fecha del sorteo!.
                </span>
              </p>
            </div>
          </Card>
        </div>

      </div>

      {/* Mensaje final */}
      <div className="text-center font-black text-white text-4xl mt-8">
        ¡BUENA SUERTE!
      </div>
      <p className="text-white text-center text-sm font-extralight mt-1">
        Recuerda que participar ya te acerca al premio.
      </p>

      {/* Script para cargar el iframe al hacer clic — versión segura y confiable */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            const container = document.getElementById('video-container');
            if (!container) return;

            container.addEventListener('click', function() {
              const playerContainer = this.querySelector('#youtube-player-container');
              const thumbnail = this.querySelector('img');
              const playButton = this.querySelector('button');

              if (playerContainer && thumbnail && playButton) {
                playerContainer.classList.remove('hidden');
                thumbnail.classList.add('hidden');
                playButton.classList.add('hidden');
              }
            });
          });
        `
      }} />
    </div>
  );
}
