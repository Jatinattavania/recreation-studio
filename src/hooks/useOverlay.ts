import { useEffect } from 'react';

type UseOverlayOptions = {
  onClose: () => void;
  /** Swapped into `document.title` while the overlay is open. */
  title?: string;
};

/**
 * The behaviour every overlay window on this site shares: body scroll lock and
 * Escape to close, plus the document title while it's open. Kept in one place
 * so the case study, gallery and player can't drift apart — backdrop click and
 * the explicit ✕ live in the markup, since each overlay owns its own shell.
 */
export function useOverlay({ onClose, title }: UseOverlayOptions) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} — ReCreation Studio`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
