// Apre un gioco dentro il Cassetto: un riquadro con la sua pagina.
const FINESTRA = async cosa => cosa !== 'embed' ? null : { render: async (p, { input }) => {
  const f = document.createElement('iframe'), chi = []; let stato = 'loading'; f.title = p.title; f.allow = 'fullscreen; autoplay; clipboard-write; web-share; screen-wake-lock; accelerometer; gyroscope'; f.src = input.slug;
  f.onload = () => { stato = 'live'; chi.forEach(c => c(stato)); try { f.contentWindow.focus(); } catch {} };
  p.append(f); return { get status() { return stato; }, onStatus: c => chi.push(c), remove: () => f.remove() };
} };
