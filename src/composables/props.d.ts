import type { Ref } from 'vue';

export interface IGsapParallaxReturn {
  isReducedMotion: Ref<boolean>;
  refreshParallax: () => Promise<void>;
}

export interface ICustomCursorReturn {
  isCursorEnabled: Ref<boolean>;
  isCursorVisible: Ref<boolean>;
  hasCursorLabel: Ref<boolean>;
  cursorLabel: Ref<string>;
}
