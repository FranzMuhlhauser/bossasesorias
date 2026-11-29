'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { pageview } from '@/lib/analytics';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // GoogleAnalytics (@next/third-parties) ya envía el page_view de la carga
  // inicial. Si se emitiera también aquí, la primera página de cada visita se
  // contaría dos veces. Solo se miden las navegaciones posteriores, que GA4 con
  // gtag no captura por su cuenta.
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    pageview();
  }, [pathname]);

  return <>{children}</>;
}
