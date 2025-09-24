import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide1() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-4 px-2">
        <div className="flex justify-center mb-4">
          <img 
            src="/src/assets/images/wokwi/slide1intro.png" 
            alt="Wokwi Simulator Introduction" 
            className="max-w-6xl w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        <div className="text-4xl mb-2">🚀</div>
        <h1 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          ¡Bienvenido al Simulador Wokwi!
        </h1>
        <p className={`text-lg max-w-3xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
          El simulador de microcontroladores más avanzado del mundo para Arduino, ESP32 y Raspberry Pi Pico
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 items-center flex-1 px-2">
        <div className="space-y-4">
          <div className={`rounded-2xl p-4 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
            <h3 className={`text-2xl font-bold mb-2 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>🔧</span>
              ¿Qué es Wokwi?
            </h3>
            <ul className={`space-y-1 text-base ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${dark ? 'bg-green-400' : 'bg-green-500'}`}></span>
                Simulador de microcontroladores en línea
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${dark ? 'bg-green-500' : 'bg-green-600'}`}></span>
                Prueba circuitos sin hardware
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${dark ? 'bg-green-600' : 'bg-green-700'}`}></span>
                Depuración de código en tiempo real
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${dark ? 'bg-yellow-500' : 'bg-yellow-600'}`}></span>
                Comparte proyectos fácilmente
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className={`rounded-2xl p-4 ${dark ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h3 className={`text-2xl font-bold mb-2 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>⚡</span>
              ¿Por qué usar Wokwi?
            </h3>
            <ul className={`space-y-2 text-base ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              <li className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>✓</span>
                <span>No necesitas hardware para empezar</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>✓</span>
                <span>Retroalimentación instantánea y depuración</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>✓</span>
                <span>Soporta Arduino, ESP32, Pico</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>✓</span>
                <span>Gratis para usar y aprender</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 text-center px-2">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-base ${dark ? 'bg-green-600 hover:bg-green-700' : 'bg-green-700 hover:bg-green-800'} text-white`}>
          <span>🎯</span>
          ¿Listo para empezar a construir? ¡Vamos!
        </div>
      </div>
    </div>
  );
}