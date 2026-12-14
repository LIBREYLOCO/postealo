import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
import { cookies } from 'next/headers';
export const dynamic = 'force-dynamic';
import { Register } from '@gitroom/frontend/components/auth/register';
import { Metadata } from 'next';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
import Link from 'next/link';
import { getT } from '@gitroom/react/translation/get.translation.service.backend';
import { LoginWithOidc } from '@gitroom/frontend/components/auth/login.with.oidc';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'POSTEALO' : 'Gitroom'} Register`,
  description: '',
};
export default async function Auth(params: {searchParams: Promise<{provider: string}>}) {
  const t = await getT();
  let registrationClosed = false;
  if (process.env.DISABLE_REGISTRATION === 'true') {
    // POSTEALO: a team invite (org cookie) may register while it is closed
    const invite = (await cookies()).get('org')?.value;
    const canRegister = (
      await (
        await internalFetch('/auth/can-register', {
          headers: invite ? { 'x-invite': invite } : {},
        })
      ).json()
    ).register;
    registrationClosed = !canRegister;
    if (!canRegister && !(await params?.searchParams)?.provider) {
      return (
        <>
          <LoginWithOidc />
          <div className="text-center">
            {t('registration_is_disabled', 'Registration is disabled')}
            <br />
            <Link className="underline hover:font-bold" href="/auth/login">
              {t('login_instead', 'Login instead')}
            </Link>
          </div>
        </>
      );
    }
  }
  return <Register registrationClosed={registrationClosed} />;
}
