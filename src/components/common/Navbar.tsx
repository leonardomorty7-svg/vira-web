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
  { name: 'Servicios', href: '/?scrollTo=servicios' },
  { name: 'Productos', href: '/?scrollTo=protocolos' },
  { name: 'Equipo Médico', href: '/?scrollTo=experiencia' },
  { name: 'Atención Continua', href: '/?scrollTo=membership' },
  { name: 'Contacto', href: '/?scrollToForm=true' },
];

const secondaryLinks = [
  { name: 'Instagram', href: 'https://instagram.com/vira' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/vira' },
];

export const Navbar = ({ isInternalPage = false }: { isInternalPage?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 1. Detección de scroll para el comportamiento adaptativo
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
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

  // Forzar el estado "Dark Theme" SOLO si el menú fullscreen está abierto para asegurar contraste.
  // El Hero ahora es Ivory Mist (Claro), por lo que por defecto el logo debe ser dark.
  const isDarkContext = isMenuOpen;
  const logoSrc = isDarkContext ? viraLogoHeroLight.src : viraLogoPrimary.src;
  const elementColorClass = isDarkContext ? "text-white" : "text-vira-navy";
  const bgColorClass = isDarkContext ? "bg-white" : "bg-vira-navy";

  return (
    <>
      {/* 3. Contenedor Principal de la Barra de Navegación */}
      <nav
        className={cn(
          'site-header fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-[var(--ease-luxury)] flex items-center justify-center h-[var(--nav-height)]',
          isMenuOpen
            ? 'bg-transparent border-transparent'
            : (isScrolled || isInternalPage)
              ? 'nav-glass-light'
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
              href="/?scrollToForm=true" 
              onClick={(e) => {
                const isHome = window.location.pathname === '/' || window.location.pathname === '';
                if (isHome) {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  setTimeout(() => {
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 400);
                }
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
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto overflow-x-hidden"
            style={{ backgroundColor: 'rgba(5, 10, 15, 0.98)' }}
          >
            {/* Ambient Glows Clínicos */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vh] rounded-full"
                   style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)', filter: 'blur(100px)' }}></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-[70vw] h-[70vh] rounded-full"
                   style={{ background: 'radial-gradient(circle, rgba(13,148,136,0.015) 0%, transparent 70%)', filter: 'blur(120px)' }}></div>
            </motion.div>

            {/* Layout Editorial Container */}
            <div className="w-full max-w-screen-2xl mx-auto px-6 lg:px-24 h-full min-h-[100dvh] flex flex-col justify-between relative z-10">
              
              {/* Spacer for Top Nav Safe Area */}
              <div className="h-20 sm:h-24 md:h-32 w-full shrink-0"></div>
              
              {/* Center Main Column - Links Editoriales Gigantes */}
              <div className="flex-1 flex flex-col justify-center items-start md:items-center w-full">
                <div className="flex flex-col gap-4 md:gap-5 w-full md:w-auto">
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
                          const isHome = window.location.pathname === '/' || window.location.pathname === '';
                          if (isHome && (link.href.startsWith('/#') || link.href.includes('scrollTo'))) {
                            e.preventDefault();
                            setIsMenuOpen(false);
                            setTimeout(() => {
                              let targetId = '';
                              if (link.href.includes('scrollToForm')) {
                                targetId = 'contact-form';
                              } else if (link.href.includes('scrollTo=')) {
                                targetId = link.href.split('scrollTo=')[1];
                              } else {
                                targetId = link.href.substring(2);
                              }
                              document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }, 400);
                          } else {
                            setIsMenuOpen(false);
                          }
                        }}
                        className="group flex items-center relative py-1"
                      >
                        {/* Texto Principal - Luxury Silence */}
                        <span className="font-display font-light text-[rgba(255,255,255,0.4)] leading-[1.1] tracking-[-0.02em] text-[2rem] sm:text-[2.5rem] md:text-[3.5rem] lg:text-[4.2rem] transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] transform group-hover:translate-x-3 group-hover:text-[rgba(255,255,255,0.95)]">
                          {link.name}
                        </span>
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Safe Area - Editorial Signature Metadata */}
              <div className="w-full pb-10 pt-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-10 shrink-0">
                
                {/* BOTTOM LEFT: Office Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-col gap-6">
                    <p className="font-mono text-[10px] text-[rgba(255,255,255,0.3)] tracking-[0.25em] uppercase leading-relaxed">
                      Bogotá, Colombia
                    </p>
                  </div>
                </motion.div>

                {/* BOTTOM RIGHT: Social Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                    {secondaryLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] text-[rgba(255,255,255,0.3)] tracking-[0.25em] uppercase hover:text-[rgba(255,255,255,0.85)] transition-colors duration-[1200ms] leading-relaxed block"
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
