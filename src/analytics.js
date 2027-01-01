// Conversão "Clique no WhatsApp (site)" do Google Ads.
const WHATSAPP_CONVERSION = 'AW-16815069437/GGkdCJvPlNodEP2xhtI-'

// Mede cliques em qualquer link do WhatsApp do site, sem atrasar a abertura da conversa.
export function trackWhatsappClicks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href^="https://wa.me/"]')
    if (!link || typeof window.gtag !== 'function') return

    window.gtag('event', 'conversion', { send_to: WHATSAPP_CONVERSION, value: 1, currency: 'BRL' })
    window.gtag('event', 'clique_whatsapp', { send_to: 'G-3Q6JG3F73X', link_text: link.textContent.trim() })
  })
}
