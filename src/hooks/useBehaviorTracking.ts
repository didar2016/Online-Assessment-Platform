'use client';

import { useEffect, useCallback } from 'react';

interface UseBehaviorTrackingOptions {
  onTabSwitch: () => void;
  onFullscreenExit: () => void;
  enabled: boolean;
}

export function useBehaviorTracking({ onTabSwitch, onFullscreenExit, enabled }: UseBehaviorTrackingOptions) {
  const handleVisibilityChange = useCallback(() => {
    if (document.hidden && enabled) {
      onTabSwitch();
    }
  }, [onTabSwitch, enabled]);

  const handleFullscreenChange = useCallback(() => {
    if (!document.fullscreenElement && enabled) {
      onFullscreenExit();
    }
  }, [onFullscreenExit, enabled]);

  useEffect(() => {
    if (!enabled) return;

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [handleVisibilityChange, handleFullscreenChange, enabled]);

  const requestFullscreen = useCallback(async () => {
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      console.warn('Fullscreen request denied');
    }
  }, []);

  return { requestFullscreen };
}
