(() => {
  const form = document.getElementById('upmotion-contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const q = new URLSearchParams(window.location.search);
  if (q.get('tipo') === 'candidatura') {
    const sel = document.getElementById('contactType');
    if (sel) sel.value = 'candidatura';
  }
  if (q.get('vaga')) {
    const subj = document.getElementById('subject');
    if (subj) subj.value = 'Candidatura: ' + q.get('vaga');
  }
  if (q.get('ref')) {
    const refInput = document.getElementById('careerReference');
    if (refInput) refInput.value = q.get('ref');
  }

  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.setAttribute('disabled', 'true');
    statusEl.className = 'form-status';
    statusEl.textContent = 'A enviar...';

    const fd = new FormData(form);
    const payload = {
      data: {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim() || undefined,
        contactType: String(fd.get('contactType') || 'geral'),
        subject: String(fd.get('subject') || '').trim(),
        message: String(fd.get('message') || '').trim(),
        careerReference: String(fd.get('careerReference') || '').trim() || undefined,
        sourcePage: window.location.pathname,
      },
    };

    const base =
      form.getAttribute('data-strapi-url') ||
      `${window.location.protocol}//${window.location.hostname}:1337`;

    try {
      const res = await fetch(`${base}/api/upmotion-contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      statusEl.className = 'form-status ok';
      statusEl.textContent = 'Mensagem enviada com sucesso! Registada no backoffice Strapi.';
    } catch {
      statusEl.className = 'form-status err';
      statusEl.textContent = 'Erro ao enviar mensagem. Verifica os campos e tenta novamente.';
    } finally {
      submitBtn.removeAttribute('disabled');
    }
  });
})();
