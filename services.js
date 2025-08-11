(async () => {
  try {
    const res = await fetch('services.json');
    const services = await res.json();
    const grid = document.getElementById('services-grid');
    services.forEach(s => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = `
        <h3>${s.name}</h3>
        <p class="muted">${s.duration} · <span class="price">$${s.price}</span></p>
        <p>${s.description}</p>
        <a class="btn small" href="booking.html">Book</a>
      `;
      grid.appendChild(el);
    });
  } catch (e) { console.error('Failed to load services:', e); }
})();