import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
            <nav className="flex flex-wrap gap-x-[16px] gap-y-[6px] text-[13px] text-[#9a9893] pt-[8px]">
              <a href="/" className="hover:underline">Inicio</a>
              <a href="/privacidad" className="hover:underline">Aviso de privacidad</a>
              <a href="/terminos" className="hover:underline">Términos de uso</a>
            </nav>
          </div>
        </div>
        <div className="flex-1 hidden lg:flex flex-col items-center justify-center gap-[28px] text-center">
          {/* POSTEALO by Libre y Loco */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/postealo-logo.png" alt="POSTEALO" width={340} height={340} className="object-contain" />
          <div className="text-[40px] font-[700] text-[#D4AF37]">POSTEALO</div>
          <div className="text-[22px] opacity-80 max-w-[520px]">
            Programa y publica en todas tus redes desde un solo lugar.
          </div>
          <div className="text-[13px] opacity-50">Creado por Libre y Loco</div>
        </div>
      </div>
    </MantineWrapper>
  );
}
