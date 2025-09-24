import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, Moon, Sun } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Logo } from './components/ui/Logo';
import { useDarkMode } from './hooks/useDarkMode';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import Slide4 from './components/Slide4';
import Slide8 from './components/Slide8';
import Slide9 from './components/Slide9';
import Slide10 from './components/Slide10';
import Slide11 from './components/Slide11';
import Slide12 from './components/Slide12';

const slides = [Slide1, Slide2, Slide3, Slide8, Slide9, Slide10, Slide4, Slide11, Slide12];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dark, setDark] = useDarkMode();

  // Debug: Log the dark mode state
  console.log('Dark mode state:', dark);
  console.log('Document classes:', document.documentElement.classList.toString());

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className={`transition-colors duration-300 min-h-screen flex flex-col ${dark ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Header - Estilo HappyTribe - Fixed */}
      <header className={`fixed top-0 left-0 right-0 z-50 shadow-lg border-b transition-colors duration-300 ${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Logo size="sm" />
              <h1 className={`text-2xl font-bold flex items-center gap-3 transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
                <span className="text-3xl">🤖</span>
                Clase de Robótica: Pi Pico W + Servo
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  console.log('Button clicked, current dark:', dark);
                  setDark(!dark);
                }}
                className={`p-2 rounded-lg transition-colors duration-300 ${dark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
              >
                {dark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
              </button>
              <div className={`font-medium transition-colors duration-300 ${dark ? 'text-green-400' : 'text-green-700'}`}>
                Diapositiva {currentSlide + 1} de {slides.length}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Layout HappyTribe */}
      <main className="flex-1 pb-20 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className={`rounded-lg shadow-lg border overflow-hidden transition-colors duration-300 ${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CurrentSlideComponent />
          </div>
        </div>
      </main>

      {/* Navigation - Estilo HappyTribe - Sticky Bottom */}
      <footer className={`fixed bottom-0 left-0 right-0 z-50 border-t py-4 transition-colors duration-300 ${dark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="lg"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Anterior
            </Button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide
                      ? (dark ? 'bg-green-400' : 'bg-green-600')
                      : (dark ? 'bg-gray-600 hover:bg-green-500' : 'bg-gray-300 hover:bg-green-500')
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <Button
              variant="primary"
              size="lg"
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2"
            >
              Siguiente
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;