import { nextTick, onMounted, onUnmounted, ref, type Ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_QUERIES, PARALLAX_SELECTORS } from './constants';
import type { IGsapParallaxReturn } from './props';

gsap.registerPlugin(ScrollTrigger);

const PIN_DEPTH_OFFSETS: readonly number[] = [18, -14, 12];

export function useGsapParallax(containerRef: Ref<HTMLElement | null>): IGsapParallaxReturn {
  const isReducedMotion = ref<boolean>(false);
  let gsapCtx: gsap.Context | null = null;

  const setupAnimations = (): void => {
    const container: HTMLElement | null = containerRef.value;
    if (!container || isReducedMotion.value) {
      return;
    }

    gsapCtx?.revert();

    gsapCtx = gsap.context(() => {
      // 1. Top Scroll Progress Bar (transform: scaleX only)
      const progressBar = document.querySelector<HTMLElement>(PARALLAX_SELECTORS.PROGRESS_BAR);
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        });
      }

      // 2. Layered Editorial Indices (01 - 05)
      const indices = gsap.utils.toArray<HTMLElement>(PARALLAX_SELECTORS.SECTION_INDEX);
      indices.forEach((indexEl: HTMLElement) => {
        gsap.fromTo(
          indexEl,
          { y: -16 },
          {
            y: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: indexEl.parentElement ?? indexEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      // 3. Staggered Metric Cards Parallax
      const metrics = gsap.utils.toArray<HTMLElement>(PARALLAX_SELECTORS.METRIC_CARD);
      metrics.forEach((metricEl: HTMLElement, idx: number) => {
        const yOffset: number = (idx + 1) * 6;
        gsap.fromTo(
          metricEl,
          { y: yOffset },
          {
            y: -yOffset,
            ease: 'none',
            scrollTrigger: {
              trigger: metricEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      });

      // 4. Projects Section Header Depth Parallax
      const projectsHeader = document.querySelector<HTMLElement>(
        PARALLAX_SELECTORS.PROJECTS_HEADER,
      );
      if (projectsHeader) {
        gsap.fromTo(
          projectsHeader,
          { y: 12 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: projectsHeader,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }

      // 5. Masonry Pin Depth Parallax (3-lane staggered vertical displacement)
      const pins = gsap.utils.toArray<HTMLElement>(PARALLAX_SELECTORS.MASONRY_PIN);
      pins.forEach((pinEl: HTMLElement, idx: number) => {
        const offset: number = PIN_DEPTH_OFFSETS[idx % PIN_DEPTH_OFFSETS.length] ?? 14;
        gsap.fromTo(
          pinEl,
          { y: offset },
          {
            y: -offset,
            ease: 'none',
            scrollTrigger: {
              trigger: pinEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          },
        );
      });

      // 6. Inner Background Banner Parallax on Project Cards
      const banners = gsap.utils.toArray<HTMLElement>(PARALLAX_SELECTORS.PIN_BANNER);
      banners.forEach((bannerEl: HTMLElement) => {
        gsap.fromTo(
          bannerEl,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: bannerEl.parentElement ?? bannerEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45,
            },
          },
        );
      });
    }, container);
  };

  const refreshParallax = async (): Promise<void> => {
    await nextTick();
    if (isReducedMotion.value) {
      return;
    }

    setupAnimations();

    const pins = gsap.utils.toArray<HTMLElement>(PARALLAX_SELECTORS.MASONRY_PIN);
    if (pins.length > 0) {
      gsap.fromTo(
        pins,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'opacity',
        },
      );
    }

    ScrollTrigger.refresh();
  };

  onMounted((): void => {
    isReducedMotion.value = window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches;
    setupAnimations();
  });

  onUnmounted((): void => {
    gsapCtx?.revert();
    gsapCtx = null;
  });

  return {
    isReducedMotion,
    refreshParallax,
  };
}
