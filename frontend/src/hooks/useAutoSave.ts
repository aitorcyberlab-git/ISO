import { useEffect, useRef, useCallback, useState } from "react";

interface UseAutoSaveOptions {
  interval?: number; // ms between auto-saves, default 5000
  onSave: () => void | Promise<void>;
  enabled?: boolean; // whether auto-save is active
}

interface UseAutoSaveReturn {
  lastSaved: Date | null;
  isSaving: boolean;
  saveNow: () => void;
  markDirty: () => void;
  isDirty: boolean;
}

export function useAutoSave({
  interval = 5000,
  onSave,
  enabled = true,
}: UseAutoSaveOptions): UseAutoSaveReturn {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const dirtyRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const markDirty = useCallback(() => {
    dirtyRef.current = true;
    setIsDirty(true);
  }, []);

  const saveNow = useCallback(async () => {
    if (!dirtyRef.current) return;
    setIsSaving(true);
    try {
      await onSave();
      dirtyRef.current = false;
      setIsDirty(false);
      setLastSaved(new Date());
    } catch (err) {
      console.error("Auto-save error:", err);
    } finally {
      setIsSaving(false);
    }
  }, [onSave]);

  useEffect(() => {
    if (!enabled) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      if (dirtyRef.current) {
        saveNow();
      }
    }, interval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [enabled, interval, saveNow]);

  // Save on unmount if dirty
  useEffect(() => {
    return () => {
      if (dirtyRef.current) {
        try {
          onSave();
        } catch {
          // Silent fail on unmount
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { lastSaved, isSaving, saveNow, markDirty, isDirty };
}