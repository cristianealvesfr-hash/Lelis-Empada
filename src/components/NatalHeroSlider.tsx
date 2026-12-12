import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Gift, UtensilsCrossed } from 'lucide-react';

interface NatalSlide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  badgeStyle: string;
  image: string;
  fallbackImage: string;
  actionText: string;
  targetCategory: string;
  icon: React.ReactNode;
}

export const NatalHeroSlider: React.FC<{ onSelectCategory: (id: string) => void }> = ({
  onSelectCategory,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: NatalSlide[] = [
    {
      id: 0,
      title: 'Ceia de Natal Lelis Empada Gourmet',
      subtitle:
        'Pratos artesanais, terrines decorados, saladas vinagrete e tortas especiais feitos sob encomenda para sua noite ser inesquecível.',
      badge: 'CARDÁPIO EXCLUSIVO NATAL 2026',
      badgeStyle: 'bg-amber-500 text-emerald-950',
      image: '/natal_hero.jpg',
      fallbackImage: '/torta_vienense_oficial.jpeg',
      actionText: 'Ver Empadas de Natal',
      targetCategory: 'natal-empadas-especiais',
      icon: <Sparkles size={14} />,
    },
    {
      id: 1,
      title: 'Saladas Vinagrete & Entradas Nobres',
      subtitle:
        'Camarão com kani, Lombinho com amêndoas e manga ou Rosbife com parmesão. Disponíveis em 500g e 1kg prontos para servir!',
      badge: 'NOVIDADE DE NATAL',
      badgeStyle: 'bg-rose-600 text-white',
      image: '/Salada.jpeg',
      fallbackImage: '/Salada.jpeg',
      actionText: 'Escolher Saladas',
      targetCategory: 'natal-saladas',
      icon: <UtensilsCrossed size={14} />,
    },
    {
      id: 2,
      title: 'Tortas Salgadas, Quiches & Rocamboles',
      subtitle:
        'Monte sua mesa com Torta Salgada 22cm, Quiches especiais, Cheesecake Salgado, Pão Saboroso e Pãozinho Delícia.',
      badge: 'ENCOMENDAS LIMITADAS',
      badgeStyle: 'bg-emerald-600 text-white',
      image: '/torta_salgada_oficial.jpeg',
      fallbackImage: '/empadas_real.jpg',
      actionText: 'Ver Tortas & Quiches',
      targetCategory: 'natal-torta-salgada',
      icon: <Gift size={14} />,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative w-full h-[250px] sm:h-[310px] md:h-[380px] overflow-hidden bg-[#102A1E]">
      {/* Decorative subtle golden sparkles */}
      <div className="absolute inset-0 pointer-events-none z-20 opacity-30 bg-[radial-gradient(#FCD34D_1px,transparent_1px)] [background-size:28px_28px]" />

      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F291E]/95 via-[#3B0D14]/75 to-transparent z-10" />

          <img
            src={slide.image}
            alt={slide.title}
            onError={(e) => {
              if (e.currentTarget.src !== window.location.origin + slide.fallbackImage) {
                e.currentTarget.src = slide.fallbackImage;
              }
            }}
            className="w-full h-full object-cover object-center scale-105"
          />

          <div className="absolute inset-y-0 left-0 w-full sm:w-[72%] md:w-[62%] flex flex-col justify-center px-6 sm:px-12 md:px-16 z-20 text-white">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase mb-3 w-fit shadow-sm ${slide.badgeStyle}`}
            >
              {slide.icon}
              {slide.badge}
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-2 text-amber-50 drop-shadow">
              {slide.title}
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-amber-100/90 leading-relaxed mb-5 font-medium line-clamp-2 sm:line-clamp-none">
              {slide.subtitle}
            </p>
            <button
              onClick={() => onSelectCategory(slide.targetCategory)}
              className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 active:scale-95 text-emerald-950 font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-lg border border-amber-200/50 w-fit transition-all duration-200"
            >
              {slide.actionText}
            </button>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/35 text-amber-100 hover:bg-black/60 transition-colors"
        aria-label="Banner anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/35 text-amber-100 hover:bg-black/60 transition-colors"
        aria-label="Próximo banner"
      >
        <ChevronRight size={20} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-6 bg-amber-400' : 'w-2 bg-white/45'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
