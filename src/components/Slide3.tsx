import { useDarkMode } from '../hooks/useDarkMode';
import { Button } from './ui/Button';

export default function Slide3() {
  const [dark] = useDarkMode();
  
  return (
    <div className={`backdrop-blur-sm w-full min-h-screen flex flex-col justify-center py-8 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">👤</div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
          Crea tu Cuenta de Wokwi
        </h2>
        <p className={`text-base max-w-2xl mx-auto transition-colors duration-300 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          Configuremos tu cuenta para empezar a construir y compartir tus proyectos
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 flex-1 px-6">
        {/* Step-by-Step Guide */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-green-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>📝</span>
              Guía Paso a Paso
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>1</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Ve a wokwi.com</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Abre tu navegador y navega al sitio web oficial de Wokwi</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>2</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Haz clic en "Registrarse"</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Busca el botón de registrarse en la esquina superior derecha</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>3</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Elige Gmail</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Selecciona "Continuar con Google" para una configuración fácil</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${dark ? 'bg-green-600' : 'bg-green-500'}`}>4</div>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Completa el Perfil</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Agrega tu nombre y confirma tu dirección de correo electrónico</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits & Features */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 ${dark ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${dark ? 'text-green-400' : 'text-green-700'}`}>
              <span className={dark ? 'text-green-300' : 'text-green-600'}>✨</span>
              ¿Por qué Crear una Cuenta?
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>💾</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Guardar Proyectos</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Almacena y accede a tus circuitos desde cualquier lugar</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🔗</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Compartir y Colaborar</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Comparte tus proyectos con compañeros y profesores</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>📚</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Acceder a Ejemplos</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Explora proyectos de la comunidad y tutoriales</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`text-lg ${dark ? 'text-green-400' : 'text-green-600'}`}>🏆</span>
                <div>
                  <p className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-gray-800'}`}>Seguir Progreso</p>
                  <p className={`text-base ${dark ? 'text-gray-300' : 'text-gray-600'}`}>Mantén un seguimiento de tu viaje de aprendizaje</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-6 text-center px-6">
        <a 
          href="https://wokwi.com" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <Button 
            variant="primary" 
            size="lg"
            className="flex items-center gap-2 mx-auto"
          >
            <span>🚀</span>
            Crear Cuenta Ahora
          </Button>
        </a>
        <p className={`text-xs mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Recomendado: Usa tu cuenta de Gmail para acceso fácil
        </p>
      </div>

      {/* Image at the bottom */}
      <div className="flex justify-center mt-6 px-6">
        <img 
          src="/src/assets/images/wokwi/createp.png" 
          alt="Proceso de Creación de Cuenta Wokwi" 
          className="max-w-4xl w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Additional Instructions */}
      <div className="mt-6 text-center px-6">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm ${dark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}>
          <span>📍</span>
          Siguiente: Haz clic en el círculo de la esquina superior derecha → Selecciona "Mis Proyectos"
        </div>
        <p className={`text-xs mt-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
          Esto te llevará a tu panel de proyectos donde puedes empezar a crear
        </p>
      </div>
    </div>
  );
}