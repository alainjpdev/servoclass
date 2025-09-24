import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide9() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🔧</div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Agregar Componentes al Proyecto
        </h2>
        <p className={`text-base max-w-2xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Aprende a agregar componentes como el servo motor a tu proyecto en Wokwi
        </p>
      </div>

      <div className="flex justify-center flex-1 px-6">
        {/* Step-by-Step Guide */}
        <div className="w-full max-w-2xl">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
            <h3 className={`text-3xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>📝</span>
              Pasos para Agregar Componentes
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>1</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Busca el botón "+"</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Encuentra el botón verde con el símbolo "+" en la barra de herramientas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>2</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Haz clic en el botón "+"</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Se desplegará un menú con todas las categorías de componentes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>3</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Busca "Servo"</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>En la categoría "Motors" o usa la barra de búsqueda</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>4</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Selecciona el Servo</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Haz clic en "SG90 Servo Motor" para agregarlo al proyecto</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="flex justify-center mt-6 px-6">
        <img 
          src="/src/assets/images/wokwi/add.png" 
          alt="Menú de Componentes en Wokwi" 
          className="max-w-5xl w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Additional Tips */}
      <div className="mt-6 text-center px-6">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm ${dark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}>
          <span>💡</span>
          Tip: También puedes usar la barra de búsqueda para encontrar componentes rápidamente
        </div>
        <p className={`text-xs mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Una vez agregado, el servo aparecerá en el área de trabajo y podrás conectarlo
        </p>
      </div>
    </div>
  );
}
