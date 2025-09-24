import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide10() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🔌</div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Conectar Servo a Pico W
        </h2>
        <p className={`text-base max-w-2xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Aprende a hacer las conexiones correctas entre el servo motor y el Raspberry Pi Pico W
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 flex-1 px-6">
        {/* Connection Steps */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>🔗</span>
              Pasos de Conexión
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-red-600' : 'bg-red-500'}`}>1</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-red-400' : 'text-red-600'}`}>Cable Rojo (VCC)</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Conecta al pin VBUS del Pico W (5V)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-gray-600' : 'bg-gray-500'}`}>2</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Cable Negro (GND)</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Conecta a cualquier pin GND del Pico W</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-orange-600' : 'bg-orange-500'}`}>3</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-orange-400' : 'text-orange-600'}`}>Cable Naranja (Signal)</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Conecta al pin GP15 del Pico W</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pin Diagram */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>📌</span>
              Diagrama de Pines
            </h3>
            <div className="space-y-3">
              <div className={`flex items-center justify-between rounded-lg p-3 ${dark ? 'bg-red-900/30' : 'bg-red-50'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className={`font-semibold ${dark ? 'text-red-400' : 'text-red-600'}`}>VBUS</span>
                </div>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>5V Power</span>
              </div>
              <div className={`flex items-center justify-between rounded-lg p-3 ${dark ? 'bg-gray-600' : 'bg-gray-100'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                  <span className={`font-semibold ${dark ? 'text-gray-400' : 'text-gray-600'}`}>GND</span>
                </div>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Ground</span>
              </div>
              <div className={`flex items-center justify-between rounded-lg p-3 ${dark ? 'bg-orange-900/30' : 'bg-orange-50'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span className={`font-semibold ${dark ? 'text-orange-400' : 'text-orange-600'}`}>GP15</span>
                </div>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>PWM Signal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="flex justify-center mt-6 px-6">
        <img 
          src="/src/assets/images/wokwi/con.png" 
          alt="Conexión del Servo al Pico W en Wokwi" 
          className="max-w-4xl w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Safety Warning */}
      <div className="mt-6 text-center px-6">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm ${dark ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-yellow-500 hover:bg-yellow-600'} text-white`}>
          <span>⚠️</span>
          Importante: Verifica las conexiones antes de ejecutar el código
        </div>
        <p className={`text-xs mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Una conexión incorrecta puede dañar el servo o el Pico W
        </p>
      </div>
    </div>
  );
}
