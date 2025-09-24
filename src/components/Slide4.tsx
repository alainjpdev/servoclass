import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide4() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-4">
        <div className="text-4xl mb-2">🔌</div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Entendiendo el Circuito
        </h2>
        <p className={`text-base transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Entendamos cómo funcionan los motores servo y las conexiones necesarias
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 flex-1">
        {/* Servo Motor Basics */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-purple-50'}`}>
            <h3 className={`text-3xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-purple-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-purple-600'}>⚙️</span>
              Conceptos Básicos del Motor Servo
            </h3>
            <div className="space-y-4">
              <div className={`rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className={`font-semibold mb-1 text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Señal de Control</div>
                <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>La señal PWM controla la posición (0° a 180°)</div>
              </div>
              <div className={`rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className={`font-semibold mb-1 text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Requisitos de Energía</div>
                <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Fuente de alimentación de 5V, ~500mA de corriente pico</div>
              </div>
              <div className={`rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div className={`font-semibold mb-1 text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Tres Cables</div>
                <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Energía (Rojo), Tierra (Negro), Señal (Naranja/Amarillo)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Connection Diagram */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-cyan-50'}`}>
            <h3 className={`text-3xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-cyan-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-cyan-600'}>🔗</span>
              Conexiones de Pines
            </h3>
            <div className="space-y-4">
              <div className={`flex items-center justify-between rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div>
                  <div className={`font-semibold ${dark ? 'text-red-400' : 'text-red-600'}`}>Cable Rojo del Servo</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Energía (+5V)</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Pin VBUS</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>O 5V externo</div>
                </div>
              </div>
              <div className={`flex items-center justify-between rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div>
                  <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Cable Negro del Servo</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Tierra (GND)</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Pin GND</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Cualquier pin de tierra</div>
                </div>
              </div>
              <div className={`flex items-center justify-between rounded-lg p-4 ${dark ? 'bg-gray-600' : 'bg-white'}`}>
                <div>
                  <div className={`font-semibold ${dark ? 'text-orange-400' : 'text-orange-600'}`}>Cable de Señal del Servo</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Control PWM</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Pin GPIO</div>
                  <div className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Usaremos GP15</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PWM Explanation */}
      <div className={`mt-8 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
        <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          <span className={dark ? 'text-green-300' : 'text-green-600'}>📊</span>
          Señal PWM Explicada
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className={`rounded-lg p-4 text-center ${dark ? 'bg-gray-600' : 'bg-white'}`}>
            <div className={`text-2xl font-bold mb-2 ${dark ? 'text-blue-400' : 'text-blue-600'}`}>1ms</div>
            <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Posición 0°</div>
            <div className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Ancho de pulso mínimo</div>
          </div>
          <div className={`rounded-lg p-4 text-center ${dark ? 'bg-gray-600' : 'bg-white'}`}>
            <div className={`text-2xl font-bold mb-2 ${dark ? 'text-purple-400' : 'text-purple-600'}`}>1.5ms</div>
            <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Posición 90°</div>
            <div className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Ancho de pulso central</div>
          </div>
          <div className={`rounded-lg p-4 text-center ${dark ? 'bg-gray-600' : 'bg-white'}`}>
            <div className={`text-2xl font-bold mb-2 ${dark ? 'text-red-400' : 'text-red-600'}`}>2ms</div>
            <div className={`font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Posición 180°</div>
            <div className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Ancho de pulso máximo</div>
          </div>
        </div>
      </div>

      {/* Connection Steps */}
      <div className={`mt-8 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-orange-50'}`}>
        <h3 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-orange-700'}`}>
          <span className={dark ? 'text-green-300' : 'text-orange-600'}>🔧</span>
          Pasos de Conexión
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-600' : 'bg-white'} shadow-lg border ${dark ? 'border-gray-500' : 'border-gray-200'}`}>
            <div className="text-center mb-4">
              <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold mb-4`}>
                1
              </div>
              <h4 className={`text-xl font-bold mb-2 ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                Conectar Energía
              </h4>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Conecta el cable rojo del servo al pin VBUS del Pico
              </p>
            </div>
            <div className={`p-3 rounded-lg ${dark ? 'bg-yellow-900/30 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'}`}>
              <div className="flex items-start gap-2">
                <span className="text-yellow-500 text-lg">⚠️</span>
                <p className={`text-xs ${dark ? 'text-yellow-200' : 'text-yellow-800'}`}>
                  Asegúrate de tener capacidad de suministro de 5V
                </p>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-600' : 'bg-white'} shadow-lg border ${dark ? 'border-gray-500' : 'border-gray-200'}`}>
            <div className="text-center mb-4">
              <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-gray-700 to-gray-900 flex items-center justify-center text-white text-2xl font-bold mb-4`}>
                2
              </div>
              <h4 className={`text-xl font-bold mb-2 ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                Conectar Tierra
              </h4>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Conecta el cable negro del servo a cualquier pin GND
              </p>
            </div>
            <div className={`p-3 rounded-lg ${dark ? 'bg-yellow-900/30 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'}`}>
              <div className="flex items-start gap-2">
                <span className="text-yellow-500 text-lg">⚠️</span>
                <p className={`text-xs ${dark ? 'text-yellow-200' : 'text-yellow-800'}`}>
                  La tierra común es esencial
                </p>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-600' : 'bg-white'} shadow-lg border ${dark ? 'border-gray-500' : 'border-gray-200'}`}>
            <div className="text-center mb-4">
              <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center text-white text-2xl font-bold mb-4`}>
                3
              </div>
              <h4 className={`text-xl font-bold mb-2 ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                Conectar Señal
              </h4>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Conecta el cable naranja del servo al pin GP15
              </p>
            </div>
            <div className={`p-3 rounded-lg ${dark ? 'bg-yellow-900/30 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'}`}>
              <div className="flex items-start gap-2">
                <span className="text-yellow-500 text-lg">⚠️</span>
                <p className={`text-xs ${dark ? 'text-yellow-200' : 'text-yellow-800'}`}>
                  Cualquier pin GPIO funciona, elegimos GP15
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Tips */}
      <div className={`mt-8 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-red-50'}`}>
        <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-red-400' : 'text-red-700'}`}>
          <span className={dark ? 'text-red-300' : 'text-red-600'}>⚠️</span>
          Consejos de Seguridad
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-red-400' : 'text-red-600'}`}>•</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                Verifica dos veces todas las conexiones antes de encender
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-red-400' : 'text-red-600'}`}>•</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                Asegúrate de la polaridad correcta (rojo a positivo, negro a tierra)
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-red-400' : 'text-red-600'}`}>•</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                Usa una protoboard para probar antes de conexiones permanentes
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-red-400' : 'text-red-600'}`}>•</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                Mantén las conexiones seguras y evita cables sueltos
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}