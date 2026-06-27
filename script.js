// script.js – FinTech prototype interactions

document.addEventListener('DOMContentLoaded', function() {
  // ----- DOM refs -----
  const landingPage = document.getElementById('landingPage');
  const dashboardPage = document.getElementById('dashboardPage');
  const loginBtnLanding = document.getElementById('loginBtnLanding');
  const getStartedBtn = document.getElementById('getStartedBtn');
  const heroOpenAccount = document.getElementById('heroOpenAccount');
  const logoutBtn = document.getElementById('logoutBtn');
  const sidebarWallet = document.getElementById('sidebarWallet');
  const dashboardBody = document.getElementById('dashboardBody');
  const walletSection = document.getElementById('walletSection');
  const dashboardTitle = document.getElementById('dashboardTitle');

  // ----- FAQQ accordion -----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', function() {
      const isActive = item.classList.contains('active');
      // close others
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // ----- Helper: show dashboard -----
  function showDashboard() {
    landingPage.style.display = 'none';
    dashboardPage.style.display = 'block';
    // default view: dashboard
    showDashboardView();
  }

  function showLanding() {
    landingPage.style.display = 'block';
    dashboardPage.style.display = 'none';
  }

  function showDashboardView() {
    dashboardBody.style.display = 'block';
    walletSection.style.display = 'none';
    dashboardTitle.textContent = 'Dashboard';
    // update sidebar active
    document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
    document.querySelector('.sidebar-nav a[href="#"]')?.classList.add('active');
  }

  function showWalletView() {
    dashboardBody.style.display = 'none';
    walletSection.style.display = 'block';
    dashboardTitle.textContent = 'Wallet';
    document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
    const walletLink = document.getElementById('sidebarWallet');
    if (walletLink) walletLink.classList.add('active');
  }

  // ----- Login / Get Started (show dashboard) -----
  function handleLogin() {
    showDashboard();
  }

  loginBtnLanding?.addEventListener('click', function(e) {
    e.preventDefault();
    handleLogin();
  });

  getStartedBtn?.addEventListener('click', function(e) {
    e.preventDefault();
    handleLogin();
  });

  heroOpenAccount?.addEventListener('click', function(e) {
    e.preventDefault();
    handleLogin();
  });

  // ----- Logout -----
  logoutBtn?.addEventListener('click', function(e) {
    e.preventDefault();
    showLanding();
  });

  // ----- Sidebar navigation: Wallet toggle -----
  sidebarWallet?.addEventListener('click', function(e) {
    e.preventDefault();
    // if currently on dashboard, show wallet; if on wallet, show dashboard (toggle)
    if (walletSection.style.display === 'none' || walletSection.style.display === '') {
      showWalletView();
    } else {
      showDashboardView();
    }
  });

  // ----- Other sidebar links (demo: just show dashboard) -----
  document.querySelectorAll('.sidebar-nav a:not(#sidebarWallet):not(#logoutBtn)').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      // if it's the dashboard link (first one) or any other, go to dashboard
      if (this.getAttribute('href') === '#') {
        showDashboardView();
      } else {
        // for others, just show dashboard as fallback
        showDashboardView();
        // optional: set title to link text
        const txt = this.textContent.trim();
        if (txt && txt !== 'Dashboard') {
          dashboardTitle.textContent = txt;
        }
        // update active
        document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // ----- Quick action buttons (demo alerts) -----
  document.querySelectorAll('.quick-actions button').forEach(btn => {
    btn.addEventListener('click', function() {
      const action = this.textContent.trim();
      alert(`🔹 ${action} action – demo prototype`);
    });
  });

  // ----- Wallet action buttons (demo) -----
  document.querySelectorAll('.wallet-actions button').forEach(btn => {
    btn.addEventListener('click', function() {
      const action = this.textContent.trim();
      alert(`💳 ${action} – prototype interaction`);
    });
  });

  // ----- Topbar notification bell (demo) -----
  document.querySelector('.topbar-right .fa-bell')?.addEventListener('click', function() {
    alert('🔔 You have 3 notifications');
  });

  // ----- Topbar search (demo) -----
  document.querySelector('.topbar-center input')?.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      alert(`🔍 Searching for: "${this.value}" (demo)`);
    }
  });

  // ----- Cards page preview (in wallet) - just a demo extra -----
  // (optional) Add a small interaction on "Learn More" feature cards
  document.querySelectorAll('.feature-card a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert(`📈 Learn more about ${this.closest('.feature-card').querySelector('h3')?.textContent || 'this feature'}`);
    });
  });

  // ----- Trust badge click (demo) -----
  document.querySelectorAll('.badge').forEach(b => {
    b.addEventListener('click', function() {
      alert(`🛡️ ${this.textContent} certified – security badge`);
    });
  });

  // ----- Testimonial star hover (just for fun) -----
  document.querySelectorAll('.testimonial .stars').forEach(star => {
    star.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1)';
    });
    star.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // ----- Footer social links (demo) -----
  document.querySelectorAll('.footer-col a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert(`🌐 ${this.textContent.trim()} – external link (demo)`);
    });
  });

  // ----- Sidebar collapse on small screens? (demo) no-op but we keep it -----
  console.log('FinTech prototype ready.');
});