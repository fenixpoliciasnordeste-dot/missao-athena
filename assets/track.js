/* Missão Athena · rastreamento
   1) Pixel da Meta: preencha PIXEL_ID quando tiver o ID (fica vazio = pixel desligado).
   2) Google Analytics: preencha GA_ID (G-XXXX) quando tiver.
   3) Repassa os UTMs da página para os links marcados com data-utm (formulário, WhatsApp etc.)
   4) Clique em botão com data-lead dispara o evento Lead no Pixel e generate_lead no GA. */
(function () {
  var PIXEL_ID = '2993648480990597';
  var GA_ID = '';

  if (PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID); fbq('track', 'PageView');
  }
  if (GA_ID) {
    var g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
  }

  var params = new URLSearchParams(location.search);
  var utm = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    if (params.get(k)) utm.push(k + '=' + encodeURIComponent(params.get(k)));
  });

  document.addEventListener('DOMContentLoaded', function () {
    if (utm.length) {
      document.querySelectorAll('a[data-utm]').forEach(function (a) {
        var h = a.getAttribute('href');
        if (!h || h.charAt(0) === '#') return;
        a.setAttribute('href', h + (h.indexOf('?') > -1 ? '&' : '?') + utm.join('&'));
      });
    }
    document.querySelectorAll('[data-lead]').forEach(function (el) {
      el.addEventListener('click', function () {
        var origem = el.getAttribute('data-lead') || 'botao';
        if (window.fbq) fbq('track', 'Lead', { content_name: origem });
        if (window.gtag) gtag('event', 'generate_lead', { origem: origem });
      });
    });
  });
})();
