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

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copy = useCallback(
    async (text: string) => {
      window.clearTimeout(timerRef.current);
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setCopyStatus(successMessage);
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
          setCopyStatus('');
        }, RESET_DELAY_MS);
      } catch {
        setCopied(false);
        setCopyStatus(failureMessage);
      }
    },
    [successMessage, failureMessage],
  );

  return { copied, copyStatus, copy };
}
