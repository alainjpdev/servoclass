import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide11() {
  const [dark] = useDarkMode();
  
  const codeExample = `from machine import Pin, PWM
import time

pwm = PWM(Pin(16))   # señal en GP16
pwm.freq(50)         # servos: ~50 Hz

def write_us(us):
    # us (microsegundos) -> duty en nanosegundos
    pwm.duty_ns(us * 1000)

# barrido continuo
#while True:
    # 0° ~ 500–600 us, 90° ~ 1500 us, 180° ~ 2400–2500 us
  #  for us in range(600, 2401, 40):   # 0° -> 180°
   #     write_us(us); time.sleep(0.02)
    #for us in range(2400, 599, -40):  # 180° -> 0°
     #   write_us(us); time.sleep(0.02)
     
write_us(1500); time.sleep(2)  # centro ~90°
write_us(600);  time.sleep(2)  # ~0°
write_us(2400); time.sleep(2)  # ~180°`;

  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">💻</div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Código para Controlar el Servo
        </h2>
        <p className={`text-base max-w-2xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Copia y pega este código en la sección de código de Wokwi para controlar tu servo
        </p>
      </div>

      <div className="flex-1 px-6">
        {/* Code Block */}
        <div className={`rounded-2xl overflow-hidden ${dark ? 'bg-gray-700' : 'bg-white'} shadow-lg border ${dark ? 'border-gray-600' : 'border-gray-200'}`}>
          {/* Code Header */}
          <div className={`px-6 py-4 border-b ${dark ? 'border-gray-600 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
            <div className="flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className={`text-sm font-medium ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                servo_control.py
              </span>
            </div>
          </div>

          {/* Code Content */}
          <div className="p-6">
            <pre className={`text-sm overflow-x-auto ${dark ? 'text-gray-300' : 'text-gray-800'}`}>
              <code>{codeExample}</code>
            </pre>
          </div>
        </div>

        {/* Code Explanation */}
        <div className={`mt-6 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-blue-50'}`}>
          <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-blue-700'}`}>
            <span className={dark ? 'text-green-300' : 'text-blue-600'}>📝</span>
            ¿Cómo Funciona el Servo?
          </h3>
          
          <div className={`mb-6 p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
            <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              El servo es como una manecilla que gira hasta donde le digas, pero no entiende "grados" directamente. 
              Lo que entiende son pulsos eléctricos muy cortitos que se repiten cada 20 ms (50 Hz). 
              Según la duración del pulso, el servo se coloca en una posición:
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <span className={`text-sm ${dark ? 'text-red-400' : 'text-red-600'}`}>•</span>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <strong>Pulso corto (~0.6 ms)</strong> → gira hacia un extremo (≈0°)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${dark ? 'text-yellow-400' : 'text-yellow-600'}`}>•</span>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <strong>Pulso medio (~1.5 ms)</strong> → queda en el centro (≈90°)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${dark ? 'text-green-400' : 'text-green-600'}`}>•</span>
                <span className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <strong>Pulso largo (~2.4 ms)</strong> → va al otro extremo (≈180°)
                </span>
              </div>
            </div>
          </div>

          <h4 className={`text-xl font-bold mb-3 ${dark ? 'text-green-400' : 'text-blue-700'}`}>
            🪜 Ahora tu código paso a paso
          </h4>
          
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>📦</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                    from machine import Pin, PWM<br/>
                    import time
                  </p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                    Importas librerías: Pin y PWM sirven para decirle al Pico qué pin usar y generar pulsos. 
                    time sirve para poner pausas.
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>⚡</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                    pwm = PWM(Pin(16))<br/>
                    pwm.freq(50)
                  </p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                    Le dices al Pico: "Usa el pin 16 y mándame pulsos 50 veces por segundo". 
                    Eso es justo lo que esperan los servos.
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg ${dark ? 'bg-gray-600' : 'bg-white'}`}>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>📝</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                    def write_us(us):<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;pwm.duty_ns(us * 1000)
                  </p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                    Creas una función para mandar pulsos del largo que quieras. us son microsegundos (ej. 1500 = 1.5 ms). 
                    duty_ns pide nanosegundos, por eso multiplicamos por 1000.
                  </p>
                  <div className="mt-2 space-y-1">
                    <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      • write_us(600) = pulso de 0.6 ms → servo a un extremo
                    </p>
                    <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      • write_us(1500) = pulso de 1.5 ms → servo al centro
                    </p>
                    <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      • write_us(2400) = pulso de 2.4 ms → servo al otro extremo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className={`mt-6 rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
          <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
            <span className={dark ? 'text-green-300' : 'text-green-600'}>📋</span>
            Instrucciones
          </h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-green-400' : 'text-green-600'}`}>1.</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Copia todo el código de arriba
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-green-400' : 'text-green-600'}`}>2.</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Ve a la pestaña "Code" en Wokwi
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-green-400' : 'text-green-600'}`}>3.</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Pega el código y presiona "Run"
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className={`text-sm ${dark ? 'text-green-400' : 'text-green-600'}`}>4.</span>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                ¡Observa cómo tu servo se mueve automáticamente!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      <div className="mt-6 text-center px-6">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm ${dark ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white`}>
          <span>🎉</span>
          ¡Felicidades! Has completado tu primer proyecto con servo motor
        </div>
        <p className={`text-xs mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Ahora puedes experimentar modificando los ángulos y tiempos en el código
        </p>
      </div>
    </div>
  );
}
