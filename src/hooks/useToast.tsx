import { useRef, CSSProperties } from 'react';
import { Id, toast } from 'react-toastify';

export function useToast() {
  const toastId = useRef<Id | null>(null);
  const notify = (message: string, color: string) =>
    (toastId.current = toast.success(message, {
      autoClose: 2000,
      className: '[&_svg]:fill-[var(--user-color)]! font-bold! text-sm!',
      progressClassName: 'bg-[var(--user-color)]!',
      style: {
        '--user-color': color,
      } as CSSProperties & { '--user-color': string },
    }));
  const update = (color: string) =>
    toastId.current &&
    toast.update(toastId.current, {
      style: {
        '--user-color': color,
      } as CSSProperties & { '--user-color': string },
    });

  function showToast(message: string, color: string) {
    if (toastId.current && toast.isActive(toastId.current)) {
      update(color);
    } else {
      notify(message, color);
    }
  }

  return { showToast };
}
