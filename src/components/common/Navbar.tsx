import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import viraLogoPrimary from '../../assets/branding/vira-logo-primary.svg';
import viraLogoHeroLight from '../../assets/branding/vira-logo-hero-light.svg';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const mainLinks = [
  { name: 'Servicios', href: '#servicios' },
  { name: 'Tecnología', href: '#tecnologia' },
  { name: 'Experiencia', href: '#experiencia' },
  { name: 'Membership', href: '#membership' },
  { name: 'Protocolos', href: '#protocolos' },
  { name: 'Tienda', href: '#tienda' },
];

const secondaryLinks = [
  { name: 'Contacto', href: '/contacto' },
  { name: 'Instagram', href: 'https://instagram.com/vira' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/vira' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 1. Detección de scroll para el comportamiento adaptativo
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);
      
      const heroElement = document.getElementById('hero-cinematic');
      if (heroElement) {
        // En home con Hero oscuro cinemático
        const threshold = window.innerHeight * 1.6;
        setIsPastHero(scrollY >= threshold);
      } else {
        // En otras páginas sin el Hero
        setIsPastHero(true);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // 2. Bloqueo de scroll cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Forzar el estado "Dark Theme" si el menú fullscreen está abierto para asegurar contraste sobre fondo navy
  const isDarkContext = !isPastHero || isMenuOpen;
  const logoSrc = isDarkContext ? viraLogoHeroLight.src : viraLogoPrimary.src;
  const elementColorClass = isDarkContext ? "text-white" : "text-vira-navy";
  const bgColorClass = isDarkContext ? "bg-white" : "bg-vira-navy";

  return (
    <>
      {/* 3. Contenedor Principal de la Barra de Navegación */}
      <nav
        className={cn(
          'site-header fixed top-0 left-0 w-full z-[60] transition-all duration-700 ease-[var(--ease-luxury)] flex items-center justify-center h-[var(--nav-height)]',
          isMenuOpen
            ? 'bg-transparent border-transparent'
            : isPastHero 
              ? 'nav-glass-light' 
              : isScrolled
                ? 'nav-glass-dark-sutil'
                : 'bg-transparent border-bottom-transparent'
        )}
      >
        <div className="w-full max-w-screen-2xl px-6 lg:px-12 flex items-center justify-between">
          
          {/* LEFT: Logo Oficial */}
          <div className="flex-1 flex justify-start items-center">
            <a href="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
              <img 
                src={logoSrc} 
                alt="VIRA" 
                className="h-6 lg:h-7 w-auto transition-opacity duration-500" 
              />
            </a>
          </div>

          {/* RIGHT: CTA Sharp y Botón Hamburguesa Premium */}
          <div className="flex-1 flex justify-end items-center gap-6 lg:gap-10">
            <a 
              href="#evaluacion" 
              onClick={(e) => {
                e.preventDefault();
                setIsMenuOpen(false);
                setTimeout(() => {
                  document.getElementById('evaluacion')?.scrollIntoView({ behavior: 'smooth' });
                }, 400);
              }}
              className={cn(
                "hidden lg:inline-flex navbar-cta-premium transition-colors duration-500",
                isMenuOpen ? "border-white/20 text-white hover:bg-white/10" : ""
              )}
            >
              Agendar evaluación
            </a>

            {/* Hamburguesa Thin Editorial Refinado */}
            <button 
              className={cn(
                "p-2 flex flex-col justify-center gap-[8px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100 group w-12 h-12 items-end cursor-pointer",
                elementColorClass
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className={cn(
                "block h-[1px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center", 
                isMenuOpen ? "w-[28px] rotate-45 translate-y-[4.5px]" : "w-[34px] group-hover:-translate-x-1 opacity-80 group-hover:opacity-100",
                bgColorClass
              )}></span>
              <span className={cn(
                "block h-[1px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center", 
                isMenuOpen ? "w-[28px] -rotate-45 -translate-y-[4.5px]" : "w-[26px] group-hover:w-[34px] group-hover:-translate-x-1 opacity-80 group-hover:opacity-100",
                bgColorClass
              )}></span>
            </button>
          </div>

        </div>
      </nav>

      {/* 4. OVERLAY FULLSCREEN PREMIUM (Navy Atmosférico) */}
      <AnimatePresence>
        {isMenuOpen && (
            <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(16px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden"
            style={{ backgroundColor: 'rgba(6, 15, 26, 0.96)' }}
          >
            {/* Ambient Glows Clínicos */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vh] rounded-full"
                   style={{ background: 'radial-gradient(circle, rgba(23,130,123,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }}></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vh] rounded-full"
                   style={{ background: 'radial-gradient(circle, rgba(13,148,136,0.04) 0%, transparent 70%)', filter: 'blur(100px)' }}></div>
            </motion.div>

            {/* Layout Editorial */}
            <div className="w-full max-w-screen-2xl px-6 lg:px-24 min-h-full py-24 my-auto flex flex-col md:flex-row items-start md:items-center justify-center gap-16 lg:gap-32 relative z-10">
              
              {/* Columna Principal - Links Editoriales Gigantes con Hover Cinematográfico */}
              <div className="flex flex-col gap-2 md:gap-3 w-full md:w-auto">
                {mainLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.15 + idx * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          setIsMenuOpen(false);
                          setTimeout(() => {
                            const targetId = link.href.substring(1);
                            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
                          }, 400);
                        } else {
                          setIsMenuOpen(false);
                        }
                      }}
                      className="group flex items-center relative py-1"
                    >
                      {/* Línea Biomédica Izquierda */}
                      <span className="absolute left-[-10px] w-[1px] h-[50%] bg-vira-teal opacity-0 transform -translate-x-2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0"></span>
                      
                      {/* Texto Principal */}
                      <span className="font-display font-extralight text-[rgba(240,248,245,0.72)] leading-[1.05] tracking-[-0.04em] text-[3rem] md:text-[4rem] lg:text-[5.5rem] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform group-hover:translate-x-5 md:group-hover:translate-x-7 group-hover:text-white group-hover:brightness-110">
                        {link.name}
                      </span>
                    </a>
                  </motion.div>
                ))}
              </div>

              {/* Columna Secundaria - Watermarks Clínicos y Contacto */}
              <div className="flex flex-col gap-10 md:gap-16 w-full md:w-auto mt-10 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0 border-white/5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-5"
                >
                  <span className="text-[9px] tracking-[0.28em] text-[rgba(45,212,191,0.5)] uppercase font-semibold">Oficina</span>
                  <div className="flex flex-col gap-2">
                    <p className="font-light text-[14px] text-[rgba(200,225,220,0.6)] tracking-wide">
                      Bogotá, Colombia
                    </p>
                    <a href="mailto:concierge@vira.co" className="font-light text-[14px] text-[rgba(200,225,220,0.6)] tracking-wide hover:text-white transition-colors duration-500">
                      concierge@vira.co
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-5"
                >
                  <span className="text-[9px] tracking-[0.28em] text-[rgba(45,212,191,0.5)] uppercase font-semibold">Redes</span>
                  <div className="flex flex-col gap-3">
                    {secondaryLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-light text-[14px] text-[rgba(200,225,220,0.6)] tracking-wide hover:text-white transition-colors duration-500 inline-block"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
