import { useCallback, useEffect, useRef, useState } from 'react';

const RESET_DELAY_MS = 3000;

/**
 * Copies text and reports the result. A success message resets after a short delay;
 * a failure message stays so the reader can follow its instructions.
 */
export function useCopyFeedback(successMessage: string, failureMessage: string) {
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const timerRef = useRef<number | undefined>(undefined);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      window.clearTimeout(timerRef.current);
      try {
        await navigator.clipboard.writeText(text);
        // The clipboard prompt can outlast the component; skip updates once it unmounts.
        if (!mountedRef.current) {
          return false;
        }
        setCopied(true);
        setCopyStatus(successMessage);
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
          setCopyStatus('');
        }, RESET_DELAY_MS);
        return true;
      } catch {
        if (!mountedRef.current) {
          return false;
        }
        setCopied(false);
        setCopyStatus(failureMessage);
        return false;
      }
    },
    [successMessage, failureMessage],
  );

  return { copied, copyStatus, copy };
}
