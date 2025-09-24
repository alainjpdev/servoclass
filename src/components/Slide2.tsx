import { useDarkMode } from '../hooks/useDarkMode';

export default function Slide2() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-2 px-4">
        <div className="text-3xl mb-1">🖼️</div>
        <h2 className={`text-2xl md:text-3xl font-bold mb-1 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Plataforma Wokwi
        </h2>
        <p className={`text-sm transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Captura de pantalla de la interfaz del simulador Wokwi
        </p>
      </div>

      <div className="flex justify-center items-center flex-1 px-2">
        <div className="w-full h-full flex items-center justify-center">
          <img 
            src="/src/assets/images/wokwi/wokwipage.png" 
            alt="Interfaz del Simulador Wokwi" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="text-center space-y-2 px-4 pb-2">
        <div>
          <a 
            href="https://wokwi.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green-medium to-brand-green-dark hover:from-brand-green-light hover:to-brand-green-medium text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span className="text-lg">🖥️</span>
            <div className="text-left">
              <div className="font-bold text-sm">¡Prueba Wokwi Ahora!</div>
              <div className="text-sm opacity-90">Comienza a Simular en Línea</div>
            </div>
            <span className="text-sm">→</span>
          </a>
        </div>
        
        <p className={`text-sm max-w-md mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Practica tus circuitos y código en el simulador de ESP32 y Arduino más avanzado del mundo antes de construir físicamente
        </p>
      </div>
    </div>
  );
}