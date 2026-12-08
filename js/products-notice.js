document.addEventListener('DOMContentLoaded', () => {

  const SESSION_KEY = 'stc_price_notice_shown';

  // Already seen this session — skip
  if (sessionStorage.getItem(SESSION_KEY)) return;

  // ── Edit the notice text here ──
  const NOTICE = {
    en: {
      title: 'Price Notice',
      text:  'The prices shown are for bulk purchase or wholesale rate. Prices for single purchase or personal use can be different.',
      btn:   'I Understand'
    },
    ne: {
      title: 'मूल्य सम्बन्धी सूचना',
      text:  'यहाँ देखाइएका मूल्यहरू थोक (होलसेल) खरिदका लागि हुन्। एकल खरिद वा व्यक्तिगत प्रयोगका लागि मूल्य फरक हुन सक्छ।',
      btn:   'मैले बुझें'
    }
  };

  const popup = document.createElement('div');
  popup.id = 'price-notice';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-label', 'Price Notice');

  popup.innerHTML = `
    <div class="pn-backdrop" id="pnBackdrop"></div>
    <div class="pn-box">
      <button class="pn-close" id="pnClose" aria-label="Close">✕</button>

      <div class="pn-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4M12 8h.01"/>
        </svg>
      </div>

      <div class="pn-lang">
        <h2 class="pn-title">${NOTICE.en.title}</h2>
        <p class="pn-text">${NOTICE.en.text}</p>
      </div>

      <div class="pn-divider"></div>

      <div class="pn-lang pn-nepali" lang="ne">
        <h2 class="pn-title">${NOTICE.ne.title}</h2>
        <p class="pn-text">${NOTICE.ne.text}</p>
      </div>

      <button class="pn-btn" id="pnBtn">
        ${NOTICE.en.btn} / ${NOTICE.ne.btn}
      </button>
    </div>
  `;

  document.body.appendChild(popup);

  function closeNotice() {
    popup.classList.remove('active');
    document.body.style.overflow = '';
    sessionStorage.setItem(SESSION_KEY, 'true');
    setTimeout(() => popup.remove(), 350);
  }

  document.getElementById('pnClose').addEventListener('click', closeNotice);
  document.getElementById('pnBtn').addEventListener('click', closeNotice);
  document.getElementById('pnBackdrop').addEventListener('click', closeNotice);
  document.addEventListener('keydown', function pnEsc(e) {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      closeNotice();
      document.removeEventListener('keydown', pnEsc);
    }
  });

  // Show shortly after page opens
  setTimeout(() => {
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
  }, 500);

});