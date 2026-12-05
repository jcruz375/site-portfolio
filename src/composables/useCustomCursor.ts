import { onMounted, onUnmounted, ref, type Ref } from 'vue';
import gsap from 'gsap';
import { MOTION_QUERIES, PARALLAX_ATTRIBUTES, PARALLAX_SELECTORS } from './constants';
import type { ICustomCursorReturn } from './props';

export function useCustomCursor(cursorRef: Ref<HTMLElement | null>): ICustomCursorReturn {
  const isCursorEnabled = ref<boolean>(false);
  const isCursorVisible = ref<boolean>(false);
  const hasCursorLabel = ref<boolean>(false);
  const cursorLabel = ref<string>('');

  let quickX: gsap.QuickToFunc | null = null;
  let quickY: gsap.QuickToFunc | null = null;

  const handleMouseMove = (event: MouseEvent): void => {
    if (!isCursorVisible.value) {
      isCursorVisible.value = true;
    }
    quickX?.(event.clientX);
    quickY?.(event.clientY);
  };

  const handleMouseOver = (event: MouseEvent): void => {
    const target = event.target as HTMLElement | null;
    const interactiveEl = target?.closest<HTMLElement>(PARALLAX_SELECTORS.CURSOR_TARGET);
    if (interactiveEl) {
      const label: string = interactiveEl.getAttribute(PARALLAX_ATTRIBUTES.CURSOR_LABEL) ?? '';
      cursorLabel.value = label;
      hasCursorLabel.value = label.length > 0;
      return;
    }
    cursorLabel.value = '';
    hasCursorLabel.value = false;
  };

  const handleMouseLeave = (): void => {
    isCursorVisible.value = false;
    hasCursorLabel.value = false;
    cursorLabel.value = '';
  };

  onMounted((): void => {
    const isFinePointer: boolean = window.matchMedia(MOTION_QUERIES.FINE_POINTER).matches;
    const isReduced: boolean = window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches;
    const cursorEl: HTMLElement | null = cursorRef.value;

    if (!isFinePointer || isReduced || !cursorEl) {
      return;
    }

    isCursorEnabled.value = true;
    quickX = gsap.quickTo(cursorEl, 'x', { duration: 0.22, ease: 'power3.out' });
    quickY = gsap.quickTo(cursorEl, 'y', { duration: 0.22, ease: 'power3.out' });

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave, { passive: true });
  });

  onUnmounted((): void => {
    window.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseover', handleMouseOver);
    document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
  });

  return {
    isCursorEnabled,
    isCursorVisible,
    hasCursorLabel,
    cursorLabel,
  };
}
