'use client';

import React, { useCallback, useState } from 'react';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useUser } from '@gitroom/frontend/components/layout/user.context';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useToaster } from '@gitroom/react/toaster/toaster';

// POSTEALO: lets an email/password account also sign in with Google
const GoogleLinkRow = () => {
  const user = useUser() as any;
  const fetch = useFetch();
  const toaster = useToaster();
  const [linked, setLinked] = useState<boolean>(!!user?.googleLinked);
  const [busy, setBusy] = useState(false);

  const connect = useCallback(async () => {
    setBusy(true);
    try {
      const res = await fetch('/user/google-link');
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) {
        toaster.show(data?.message || 'No se pudo iniciar Google', 'warning');
        return;
      }
      window.location.href = data.url;
    } finally {
      setBusy(false);
    }
  }, [fetch, toaster]);

  const disconnect = useCallback(async () => {
    setBusy(true);
    try {
      await fetch('/user/google-unlink', { method: 'POST' });
      setLinked(false);
      toaster.show('Google desconectado', 'success');
    } finally {
      setBusy(false);
    }
  }, [fetch, toaster]);

  return (
    <div className="flex items-center justify-between gap-[24px]">
      <div className="flex flex-col gap-[4px]">
        <div className="text-[14px]">Google</div>
        <div className="text-[12px] text-textItemBlur">
          {linked
            ? 'Puedes entrar también con tu cuenta de Google.'
            : 'Conecta Google para entrar con un clic, además de tu contraseña.'}
        </div>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={linked ? disconnect : connect}
        className="text-[14px] px-[16px] py-[8px] rounded-[4px] border border-fifth hover:bg-boxHover disabled:opacity-50"
      >
        {linked ? 'Desconectar Google' : 'Conectar Google'}
      </button>
    </div>
  );
};

const AuthenticationComponent = () => {
  const t = useT();
  const user = useUser();
  const { googleLoginEnabled } = useVariables();

  const methods: Record<
    string,
    { label: string; showEmail: boolean; showId?: boolean }
  > = {
    LOCAL: {
      label: t('auth_method_local', 'Email and password'),
      showEmail: true,
    },
    GITHUB: { label: t('auth_method_github', 'GitHub'), showEmail: true },
    GOOGLE: { label: t('auth_method_google', 'Google'), showEmail: true },
    APPLE: { label: t('auth_method_apple', 'Apple'), showEmail: true },
    FARCASTER: {
      label: t('auth_method_farcaster', 'Farcaster'),
      showEmail: false,
      showId: true,
    },
    WALLET: {
      label: t('auth_method_wallet', 'Wallet'),
      showEmail: false,
      showId: true,
    },
    GENERIC: {
      label: t('auth_method_generic', 'Single sign-on'),
      showEmail: false,
      showId: true,
    },
  };

  const method = user?.providerName && methods[user.providerName];

  if (!method) {
    return null;
  }

  return (
    <div className="my-[16px] mt-[16px] bg-sixth border-fifth border rounded-[4px] p-[24px] flex flex-col gap-[24px]">
      <div className="mt-[4px]">{t('authentication', 'Authentication')}</div>
      <div className="flex items-center justify-between gap-[24px]">
        <div className="text-[14px]">{method.label}</div>
        {method.showEmail && (
          <div className="text-[14px] text-textItemBlur">{user.email}</div>
        )}
        {method.showId && (
          <div className="text-[14px] text-textItemBlur">
            {t('user_id', 'User ID')}: {user.id}
          </div>
        )}
      </div>
      {user?.providerName === 'LOCAL' && googleLoginEnabled && (
        <GoogleLinkRow />
      )}
    </div>
  );
};

export default AuthenticationComponent;
