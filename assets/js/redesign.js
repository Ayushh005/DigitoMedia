/**
 * DIGITO MEDIA - Interactive Engine & Modern UX (2025/2026)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar styling on scroll
  const navbar = document.querySelector('.main-navbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });

  backToTopBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. Interactive Before vs After SEO Toggle
  const toggleBefore = document.getElementById('toggleBefore');
  const toggleAfter = document.getElementById('toggleAfter');
  const metricTraffic = document.getElementById('metricTraffic');
  const metricSpeed = document.getElementById('metricSpeed');
  const metricBounce = document.getElementById('metricBounce');
  const metricConversion = document.getElementById('metricConversion');

  const barTraffic = document.getElementById('barTraffic');
  const barSpeed = document.getElementById('barSpeed');
  const barBounce = document.getElementById('barBounce');
  const barConversion = document.getElementById('barConversion');
  const comparisonStatusBadge = document.getElementById('comparisonStatusBadge');

  function setComparisonState(state) {
    if (state === 'after') {
      toggleAfter?.classList.add('active');
      toggleBefore?.classList.remove('active');
      if (comparisonStatusBadge) {
        comparisonStatusBadge.innerHTML = '<span class="status-dot me-2"></span>AI-Optimized Growth State';
        comparisonStatusBadge.className = 'badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill';
      }

      if (metricTraffic) metricTraffic.textContent = '48,500 / mo (+240%)';
      if (metricSpeed) metricSpeed.textContent = '0.85s (Core Web Vitals Pass)';
      if (metricBounce) metricBounce.textContent = '26.4% (-42% Drop)';
      if (metricConversion) metricConversion.textContent = '4.9% (3.8x Industry Avg)';

      if (barTraffic) { barTraffic.style.width = '88%'; barTraffic.style.background = 'linear-gradient(90deg, #6366f1, #06b6d4)'; }
      if (barSpeed) { barSpeed.style.width = '94%'; barSpeed.style.background = 'linear-gradient(90deg, #10b981, #06b6d4)'; }
      if (barBounce) { barBounce.style.width = '28%'; barBounce.style.background = '#10b981'; }
      if (barConversion) { barConversion.style.width = '78%'; barConversion.style.background = 'linear-gradient(90deg, #a855f7, #6366f1)'; }
    } else {
      toggleBefore?.classList.add('active');
      toggleAfter?.classList.remove('active');
      if (comparisonStatusBadge) {
        comparisonStatusBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation me-2"></i>Baseline Pre-Optimization';
        comparisonStatusBadge.className = 'badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-2 rounded-pill';
      }

      if (metricTraffic) metricTraffic.textContent = '14,200 / mo (Stagnant)';
      if (metricSpeed) metricSpeed.textContent = '4.2s (Fails Google CWV)';
      if (metricBounce) metricBounce.textContent = '68.2% (High Abandonment)';
      if (metricConversion) metricConversion.textContent = '1.2% (Low Conversion)';

      if (barTraffic) { barTraffic.style.width = '25%'; barTraffic.style.background = '#ef4444'; }
      if (barSpeed) { barSpeed.style.width = '20%'; barSpeed.style.background = '#f59e0b'; }
      if (barBounce) { barBounce.style.width = '70%'; barBounce.style.background = '#ef4444'; }
      if (barConversion) { barConversion.style.width = '18%'; barConversion.style.background = '#64748b'; }
    }
  }

  toggleBefore?.addEventListener('click', () => setComparisonState('before'));
  toggleAfter?.addEventListener('click', () => setComparisonState('after'));

  // Initialize in "after" state
  setComparisonState('after');

  // 3. Interactive ROI Growth Calculator
  const sliderTraffic = document.getElementById('calcTraffic');
  const sliderSpend = document.getElementById('calcSpend');
  const valTrafficDisplay = document.getElementById('calcTrafficVal');
  const valSpendDisplay = document.getElementById('calcSpendVal');

  const outEstTraffic = document.getElementById('outEstTraffic');
  const outEstLeads = document.getElementById('outEstLeads');
  const outEstRevenue = document.getElementById('outEstRevenue');
  const outEstCAC = document.getElementById('outEstCAC');

  function updateCalculator() {
    if (!sliderTraffic || !sliderSpend) return;
    const traffic = parseInt(sliderTraffic.value, 10);
    const spend = parseInt(sliderSpend.value, 10);

    valTrafficDisplay.textContent = Number(traffic).toLocaleString() + ' visitors/mo';
    valSpendDisplay.textContent = '$' + Number(spend).toLocaleString() + '/mo';

    // AI Multipliers
    const projectedTraffic = Math.round(traffic * 2.8);
    const projectedLeads = Math.round(projectedTraffic * 0.042);
    const projectedRevenue = Math.round(projectedLeads * 350 + spend * 3.8);
    const cacReduction = 45; // 45%

    if (outEstTraffic) outEstTraffic.textContent = '+' + Number(projectedTraffic).toLocaleString();
    if (outEstLeads) outEstLeads.textContent = Number(projectedLeads).toLocaleString() + ' /mo';
    if (outEstRevenue) outEstRevenue.textContent = '$' + Number(projectedRevenue).toLocaleString();
    if (outEstCAC) outEstCAC.textContent = '-' + cacReduction + '%';
  }

  sliderTraffic?.addEventListener('input', updateCalculator);
  sliderSpend?.addEventListener('input', updateCalculator);
  updateCalculator();

  // 4. Interactive Instant AI Audit Modal Simulation
  const runAuditBtn = document.getElementById('runAuditBtn');
  const auditUrlInput = document.getElementById('auditUrlInput');
  const auditProgressSection = document.getElementById('auditProgressSection');
  const auditProgressBar = document.getElementById('auditProgressBar');
  const auditStatusText = document.getElementById('auditStatusText');
  const auditResultSection = document.getElementById('auditResultSection');
  const auditDomainDisplay = document.getElementById('auditDomainDisplay');

  runAuditBtn?.addEventListener('click', () => {
    let url = auditUrlInput?.value.trim();
    if (!url) {
      alert('Please enter your website URL first.');
      auditUrlInput?.focus();
      return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    const domainName = url.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '').split('/')[0];
    if (auditDomainDisplay) auditDomainDisplay.textContent = domainName;

    runAuditBtn.disabled = true;
    runAuditBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Analyzing Domain...';
    auditProgressSection?.classList.remove('d-none');
    auditResultSection?.classList.add('d-none');

    const stages = [
      { pct: 20, text: 'Scanning server response & Core Web Vitals...' },
      { pct: 45, text: 'Analyzing keyword authority & Google SERP ranking...' },
      { pct: 75, text: 'Running Generative Engine (GEO) & AI Assistant visibility check...' },
      { pct: 95, text: 'Auditing conversion bottlenecks & competitor gap...' },
      { pct: 100, text: 'AI Growth Audit Report Complete!' }
    ];

    let currentStage = 0;
    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        if (auditProgressBar) auditProgressBar.style.width = stages[currentStage].pct + '%';
        if (auditStatusText) auditStatusText.textContent = stages[currentStage].text;
        currentStage++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          auditProgressSection?.classList.add('d-none');
          auditResultSection?.classList.remove('d-none');
          runAuditBtn.disabled = false;
          runAuditBtn.innerHTML = '<i class="fa-solid fa-bolt me-2"></i> Run AI Audit';
        }, 500);
      }
    }, 600);
  });

  // 5. Service Category Filter Tabs
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceItems = document.querySelectorAll('.service-item-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      serviceItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
          item.classList.add('fade-in');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 6. Contact & Free Website Audit Form Submission Feedback
  const auditForm = document.getElementById('consultationAuditForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  auditForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = auditForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Submitting Request...';
    }

    setTimeout(() => {
      if (formSuccessAlert) {
        formSuccessAlert.classList.remove('d-none');
      }
      auditForm.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i> Audit Request Received!';
      }
    }, 1000);
  });

  // 7. Blog / Insights Newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to DIGITO MEDIA AI marketing insights!');
    newsletterForm.reset();
  });
});
