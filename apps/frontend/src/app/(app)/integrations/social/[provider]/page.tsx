import { ContinueIntegration } from '@gitroom/frontend/components/launches/continue.integration';
import { cookies } from 'next/headers';
import { LinkGoogleContinue } from '@gitroom/frontend/components/auth/link-google.continue';

export const dynamic = 'force-dynamic';

export default async function Page(
  props: {
    params: Promise<{
      provider: string;
    }>;
    searchParams: Promise<any>;
  }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;

  const {
    provider
  } = params;

  const get = (await cookies()).get('auth');

  // POSTEALO: Google login being linked from Settings, not a YouTube channel
  if (
    provider === 'youtube' &&
    typeof searchParams?.state === 'string' &&
    searchParams.state.startsWith('link-google-')
  ) {
    return (
      <LinkGoogleContinue
        code={String(searchParams.code || '')}
        state={searchParams.state}
      />
    );
  }
  return <ContinueIntegration searchParams={searchParams} provider={provider} logged={!!get?.name} />;
}
