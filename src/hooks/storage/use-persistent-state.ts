import { useCallback, useEffect, useRef, useState } from 'react';
import type { SetStateAction } from 'react';
import { readSnapshot, writeSnapshot } from '../../services/storage/snapshot.service.ts';

/**
 * Validates persisted JSON before exposing it; writes are serialized to prevent stale saves.
 */
export function usePersistentState<T>(
  key: string,
  initial: T,
  validate: (value: unknown) => value is T,
) {
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const queue = useRef(Promise.resolve());
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    let cancelled = false;
    readSnapshot(key)
      .then((raw) => {
        const parsed: unknown = raw === null ? initial : JSON.parse(raw);
        if (!validate(parsed)) throw new Error('Invalid stored data');
        if (!cancelled) {
          setValue(parsed);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('error');
          setError('No se pudieron leer tus datos. Puedes restablecer esta demo.');
        }
      });
    return () => {
      cancelled = true;
      mounted.current = false;
    };
  }, [key, initial, validate]);

  useEffect(() => {
    if (status !== 'ready') return;
    const snapshot = JSON.stringify(value);
    queue.current = queue.current
      .then(() => writeSnapshot(key, snapshot))
      .then(() => {
        if (mounted.current) setError('');
      })
      .catch(() => {
        if (mounted.current)
          setError(
            'No se pudieron guardar los cambios. Mantén la app abierta y vuelve a intentar.',
          );
      });
  }, [key, value, status]);

  const update = useCallback(
    (next: SetStateAction<T>) => {
      if (status === 'ready') setValue(next);
    },
    [status],
  );
  const reset = useCallback(() => {
    setValue(initial);
    setError('');
    setStatus('ready');
  }, [initial]);
  return { value, update, status, error, reset, ready: status === 'ready' };
}
