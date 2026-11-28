// Aplica el modo oscuro guardado antes de que cargue Angular, para que no parpadee.
try {
  if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch { /* sin almacenamiento */ }
