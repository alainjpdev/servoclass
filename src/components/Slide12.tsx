import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide12() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-8">
        <div className="text-6xl mb-4 animate-bounce">🎉</div>
        <h1 className={`text-5xl md:text-6xl font-bold mb-4 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          ¡Vualá! ¡Servo Moviéndose! 🎉
        </h1>
        <p className={`text-xl max-w-3xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          ¡Felicidades! Has completado exitosamente tu primer proyecto de robótica con servo motor
        </p>
      </div>

      <div className="flex justify-center flex-1 px-6">
        <div className="w-full max-w-4xl">
          {/* Success Animation */}
          <div className={`rounded-2xl p-8 text-center ${dark ? 'bg-gradient-to-br from-green-800 to-green-900' : 'bg-gradient-to-br from-green-100 to-green-200'} shadow-2xl`}>
            <div className="text-8xl mb-6 animate-pulse">🤖</div>
            <h2 className={`text-3xl font-bold mb-4 ${dark ? 'text-green-200' : 'text-green-800'}`}>
              ¡Tu Servo Está Funcionando!
            </h2>
            <p className={`text-lg mb-6 ${dark ? 'text-green-300' : 'text-green-700'}`}>
              El servo se mueve automáticamente entre las posiciones 0°, 90° y 180°
            </p>
            
            {/* Animated Servo Movement */}
            <div className="flex justify-center items-center mb-8">
              <div className="relative">
                <div className={`w-32 h-32 rounded-full flex items-center justify-center ${dark ? 'bg-gray-700' : 'bg-white'} shadow-lg`}>
                  <div className="text-4xl">⚙️</div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className={`w-1 h-16 ${dark ? 'bg-green-400' : 'bg-green-600'} rounded-full origin-bottom animate-spin`} style={{animationDuration: '3s'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* What You Learned */}
          <div className={`mt-8 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-blue-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-blue-600'}>🎓</span>
              Lo Que Has Aprendido
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🔧</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Configuración de Wokwi</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Crear proyectos y agregar componentes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🔌</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Conexiones Eléctricas</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>VCC, GND y señal PWM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>💻</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Programación MicroPython</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Control de PWM y timing</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>⚙️</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Funcionamiento de Servos</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Pulsos PWM y posicionamiento</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🎯</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Simulación en Tiempo Real</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Testing sin hardware físico</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🚀</span>
                  <div>
                    <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Proyecto Completo</p>
                    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>De la teoría a la práctica</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className={`mt-8 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-purple-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-purple-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-purple-600'}>🚀</span>
              Próximos Pasos
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className="text-2xl mb-2">🦾</div>
                <h4 className={`font-bold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Brazo Robótico</h4>
                <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Múltiples servos coordinados</p>
              </div>
              <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className="text-2xl mb-2">📡</div>
                <h4 className={`font-bold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Control WiFi</h4>
                <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Control remoto desde móvil</p>
              </div>
              <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className="text-2xl mb-2">🎮</div>
                <h4 className={`font-bold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Sensores</h4>
                <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Servo que responde a sensores</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final Celebration */}
      <div className="mt-8 text-center px-6">
        <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-lg ${dark ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'} text-white shadow-lg`}>
          <span className="text-2xl">🎊</span>
          ¡Proyecto Completado con Éxito!
          <span className="text-2xl">🎊</span>
        </div>
        <p className={`text-sm mt-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          ¡Ahora eres un experto en control de servos con Raspberry Pi Pico W!
        </p>
      </div>
    </div>
  );
}
