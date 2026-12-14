'use client';

import { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';

// POSTEALO: Google comes back here after "Conectar Google" in Settings
export const LinkGoogleContinue: FC<{ code: string; state: string }> = ({
  code,
  state,
}) => {
  const fetch = useFetch();
  const { push } = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch('/user/google-link', {
        method: 'POST',
        body: JSON.stringify({ code, state }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.message || 'No se pudo conectar Google');
        return;
      }
      push('/settings?googleLinked=true');
    })();
  }, []);

  return (
    <div className="flex flex-1 items-center justify-center text-white">
      <div className="text-center flex flex-col gap-[16px]">
        <div className="text-[24px] font-semibold">
          {error ? 'No se pudo conectar Google' : 'Conectando Google...'}
        </div>
        {error && (
          <>
            <div className="text-[16px] text-gray-400 max-w-[420px]">
              {error}
            </div>
            <a className="underline" href="/settings">
              Volver a Ajustes
            </a>
          </>
        )}
      </div>
    </div>
  );
};
