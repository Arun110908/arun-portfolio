import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
    });

    const updateScroll = () => ScrollTrigger.update();
    const ticker = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', updateScroll);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(500, 33);

    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(
        '.cinematic-root main section, .cinematic-root > section',
      );

      sections.forEach((section) => {
        const heading = section.querySelector('h1, h2');

        if (heading && !heading.closest('#top')) {
          gsap.fromTo(
            heading,
            { y: 34, opacity: 0, filter: 'blur(7px)' },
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

        const cards = section.querySelectorAll(
          '#projects article, #skills .grid > div, #experience .grid > div, #certifications .grid > div',
        );

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 38, opacity: 0, scale: 0.97 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              stagger: 0.13,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 76%',
                once: true,
              },
            },
          );
        }

        const paragraphs = section.querySelectorAll(
          ':scope > div > div > p',
        );

        if (paragraphs.length) {
          gsap.fromTo(
            paragraphs,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }
      });

      const hero = document.querySelector('#top');

      if (hero) {
        const content = hero.querySelector('.relative.mx-auto');

        if (content) {
          gsap.fromTo(
            content.children,
            { y: 34, opacity: 0 },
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
        '.cinematic-root > header',
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      );

      mm.add('(min-width: 701px)', () => {
        const cleanups: Array<() => void> = [];

        gsap.utils.toArray<HTMLElement>('#projects article').forEach((card) => {
          const move = gsap.quickTo(card, 'rotationY', {
            duration: 0.35,
            ease: 'power2.out',
          });

          const moveX = gsap.quickTo(card, 'rotationX', {
            duration: 0.35,
            ease: 'power2.out',
          });

          const reset = () => {
            move(0);
            moveX(0);
          };

          const onMove = (event: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            move(x * 5);
            moveX(y * -4);
          };

          card.addEventListener('mousemove', onMove);
          card.addEventListener('mouseleave', reset);

          cleanups.push(() => {
            card.removeEventListener('mousemove', onMove);
            card.removeEventListener('mouseleave', reset);
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    });

    return () => {
      context.revert();
      mm.revert();
      lenis.off('scroll', updateScroll);
      lenis.destroy();
      gsap.ticker.remove(ticker);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}
