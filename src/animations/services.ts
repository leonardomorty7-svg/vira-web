import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initServicesAnimations = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scene Scroll Animations
  const scenes = document.querySelectorAll('.specialty-scene');

  scenes.forEach((scene) => {
    // Divider
    const divider = scene.querySelector('[data-scene-divider]');
    if (divider) {
      gsap.fromTo(divider, 
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: scene,
            start: 'top 85%',
          }
        }
      );
    }

    // Number
    const number = scene.querySelector('[data-scene-number]');
    if (number) {
      gsap.to(number, {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: scene,
          start: 'top 70%',
        }
      });
    }

    // Title
    const title = scene.querySelector('[data-scene-title]');
    if (title && !prefersReducedMotion) {
      gsap.fromTo(title,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: scene,
            start: 'top 70%',
          }
        }
      );
    } else if (title) {
      // Fallback for reduced motion
      gsap.fromTo(title, { opacity: 0 }, { opacity: 1, duration: 1, scrollTrigger: { trigger: scene, start: 'top 70%' } });
    }

    // Content Stagger
    const content = scene.querySelector('[data-scene-content]');
    if (content) {
      const elements = Array.from(content.children);
      gsap.fromTo(elements,
        { y: prefersReducedMotion ? 0 : 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: prefersReducedMotion ? 0 : 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: scene,
            start: 'top 65%',
          }
        }
      );
    }

    // Image Reveal
    const imageReveal = scene.querySelector('[data-image-reveal]');
    if (imageReveal && !prefersReducedMotion) {
      gsap.to(imageReveal, {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: scene,
          start: 'top 70%',
        }
      });
    } else if (imageReveal) {
      gsap.fromTo(imageReveal, { opacity: 0 }, { opacity: 1, duration: 1, scrollTrigger: { trigger: scene, start: 'top 70%' } });
    }

    // Image Parallax
    const imageParallax = scene.querySelector('[data-image-parallax]');
    if (imageParallax && !prefersReducedMotion) {
      gsap.to(imageParallax, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }
  });

  // 2. Filter Logic
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const filterCount = document.getElementById('filter-count');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLElement;
      const objective = target.getAttribute('data-filter-btn');
      
      // Update active states
      filterButtons.forEach(b => {
        b.classList.remove('bg-vira-navy', 'text-vira-ice', 'border-transparent');
        b.classList.add('bg-transparent', 'border-vira-silver/30', 'text-vira-navy');
      });
      target.classList.remove('bg-transparent', 'border-vira-silver/30', 'text-vira-navy');
      target.classList.add('bg-vira-navy', 'text-vira-ice', 'border-transparent');

      // Filter scenes
      let visibleCount = 0;
      scenes.forEach((scene: any) => {
        const sceneObj = scene.getAttribute('data-objective');
        const isMatch = objective === 'todas' || sceneObj === objective;
        
        if (isMatch) {
          scene.style.display = 'flex';
          visibleCount++;
          // Trigger a quick fade in
          gsap.fromTo(scene, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' });
          // Refresh scroll triggers for new layout positions
        } else {
          scene.style.display = 'none';
        }
      });

      if (filterCount) {
        filterCount.innerText = `${visibleCount} de 11`;
      }
      
      // We must refresh ScrollTrigger because elements changed display state
      setTimeout(() => ScrollTrigger.refresh(), 50);
    });
  });
};
