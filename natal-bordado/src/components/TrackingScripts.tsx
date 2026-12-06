import Script from "next/script";
import { tracking } from "@/config/tracking";

/** Carrega somente os pixels configurados. PageView é disparado uma vez por carregamento (pelo pixel ou pela Nexofy). */
export function TrackingScripts() {
  const { metaPixelId, nexofyKey, ga4Id, utmifyPixelId, utmifyUtmScript } = tracking;
  // Com a Nexofy ligada, ela dispara o PageView; sem ela, o próprio pixel dispara.
  const pageView = nexofyKey ? "" : "fbq('track','PageView');";
  // A Nexofy carrega logo depois do init do pixel, nesta ordem.
  const nexofy = nexofyKey
    ? `var x=document.createElement('script');x.async=!0;x.src='https://appnexofy.com.br/nexofy.js';x.setAttribute('data-public-key',${JSON.stringify(nexofyKey)});x.setAttribute('data-auto-page-view','true');document.head.appendChild(x);`
    : "";
  return (
    <>
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixelId)});${pageView}${nexofy}`}
        </Script>
      )}
      {metaPixelId && (
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${encodeURIComponent(metaPixelId)}&ev=PageView&noscript=1`} />
        </noscript>
      )}
      {ga4Id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)});`}
          </Script>
        </>
      )}
      {utmifyPixelId && (
        <Script id="utmify-pixel" strategy="afterInteractive">
          {`window.pixelId=${JSON.stringify(utmifyPixelId)};var a=document.createElement('script');a.setAttribute('async','');a.setAttribute('defer','');a.setAttribute('src','https://cdn.utmify.com.br/scripts/pixel/pixel.js');document.head.appendChild(a);`}
        </Script>
      )}
      {utmifyUtmScript && (
        <Script src="https://cdn.utmify.com.br/scripts/utms/latest.js" strategy="afterInteractive" />
      )}
    </>
  );
}
