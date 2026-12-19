// DPDP Act 2023 Compliant Cookie Consent Banner for CreoFlow (creoflow.in)
(function() {
  const STORAGE_KEY = 'creoflow_cookie_consent_v1';
  if (localStorage.getItem(STORAGE_KEY)) return;

  function mountBanner() {
    if (document.getElementById('creoflow-cookie-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'creoflow-cookie-banner';
    banner.className = 'cookie-banner show';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie and privacy consent');
    banner.innerHTML = `
      <p>
        <strong>Privacy &amp; Cookies:</strong> We use only essential storage/cookies to keep our site and client portal working. No hidden tracking or third-party ad pixels run without your consent. Read our <a href="privacy.html">Privacy Policy</a>.
      </p>
      <div class="cookie-actions">
        <button type="button" id="cf-cookie-decline" class="btn-ghost" style="padding:8px 16px;font-size:12.5px;">Essential Only</button>
        <button type="button" id="cf-cookie-accept" class="btn-primary" style="padding:8px 18px;font-size:12.5px;">Accept All</button>
      </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('cf-cookie-accept').addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: 'all', ts: new Date().toISOString() }));
      banner.classList.remove('show');
    });
    document.getElementById('cf-cookie-decline').addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: 'essential', ts: new Date().toISOString() }));
      banner.classList.remove('show');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBanner);
  } else {
    mountBanner();
  }
})();
