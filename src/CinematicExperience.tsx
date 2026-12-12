import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.15,
    });

    const updateScroll = () => ScrollTrigger.update();
    const ticker = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', updateScroll);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('#root section');

      sections.forEach((section, index) => {
        const heading = section.querySelector('h1, h2');
        const intro = section.querySelector('p');

        if (heading) {
          gsap.fromTo(
            heading,
            { y: 42, opacity: 0, filter: 'blur(8px)' },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: heading,
                start: 'top 88%',
                once: true,
              },
            },
          );
        }

        if (intro && index > 0) {
          gsap.fromTo(
            intro,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: intro,
                start: 'top 91%',
                once: true,
              },
            },
          );
        }

        const cards = section.querySelectorAll(
          '.grid > div, .grid > article, [data-motion-card]',
        );

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 36, opacity: 0, scale: 0.975 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.72,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true,
              },
            },
          );
        }
      });

      const hero = document.querySelector('#top');
      if (hero) {
        const heroContent = hero.querySelector('.relative.mx-auto');
        if (heroContent) {
          gsap.fromTo(
            heroContent.children,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.14,
              ease: 'power3.out',
              delay: 0.2,
            },
          );
        }
      }

      gsap.fromTo(
        'header',
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      );
    });

    return () => {
      context.revert();
      lenis.off('scroll', updateScroll);
      lenis.destroy();
      gsap.ticker.remove(ticker);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}
