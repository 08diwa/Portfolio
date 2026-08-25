document.addEventListener('DOMContentLoaded', () => {
  // Loading Screen handling
  const loader = document.getElementById('saas-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500); // Small timeout to complete visual fill transition
    });

    // Fallback: in case window load takes too long, hide after 1.5s
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 1500);
  }

  // Theme Switching
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark'; // Dark theme default for premium SaaS feel

  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let newTheme = theme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // Mobile Menu Navigation
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }

  // Close mobile nav on click
  const navLinksList = document.querySelectorAll('.nav-link');
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });

  // Sticky navbar shrink & active links
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

      if (targetLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetLink.classList.add('active');
        } else {
          targetLink.classList.remove('active');
        }
      }
    });

    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      if (window.scrollY > 500) {
        backToTopBtn.style.display = 'flex';
      } else {
        backToTopBtn.style.display = 'none';
      }
    }
  });

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Tech Stack Integrations Tabs
  const techTabs = document.querySelectorAll('.tech-tab');
  const techPanels = document.querySelectorAll('.tech-grid-panel');

  techTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanel = tab.getAttribute('data-tab');

      techTabs.forEach(t => t.classList.remove('active'));
      techPanels.forEach(p => {
        p.classList.remove('active');
        // Reset progress bar animations on tab change
        const bars = p.querySelectorAll('.connector-progress-bar');
        bars.forEach(b => b.style.width = '0');
      });

      tab.classList.add('active');
      const activePanel = document.getElementById(`tech-${targetPanel}`);
      activePanel.classList.add('active');
      
      // Animate progress bars in active panel
      setTimeout(() => {
        const bars = activePanel.querySelectorAll('.connector-progress-bar');
        bars.forEach(b => {
          b.style.width = b.getAttribute('data-progress') + '%';
        });
      }, 50);
    });
  });

  // Project Details Collapsible Accordions
  const detailsButtons = document.querySelectorAll('.details-toggle-btn');
  detailsButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('open');
      const panelId = btn.getAttribute('data-details-id');
      const panel = document.getElementById(panelId);
      panel.classList.toggle('open');
    });
  });

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // If it's a tech section reveal or connector grid panel, animate its bars
        if (entry.target.id === 'skills' || entry.target.classList.contains('tech-grid-panel')) {
          const bars = entry.target.querySelectorAll('.connector-progress-bar');
          bars.forEach(b => {
            b.style.width = b.getAttribute('data-progress') + '%';
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Live Console Log Stream Simulation (Hero Dashboard Visual)
  const consoleLinesContainer = document.getElementById('console-lines');
  if (consoleLinesContainer) {
    const logsList = [
      { text: 'Starting microservices gateway...', type: 'info' },
      { text: 'Connected PostgreSQL DB instance: Host-Port-5432', type: 'success' },
      { text: 'LEDZE+ ERP Auth Module initialized.', type: 'info' },
      { text: 'Calculated payroll run #28819 in 14.2ms.', type: 'success' },
      { text: 'Token verification: claims principal verified.', type: 'success' },
      { text: 'API call GET /api/v1/employees/count (Status: 200)', type: 'info' },
      { text: 'Clean session flush completed.', type: 'success' },
      { text: 'WARNING: Connection pool usage high (72%), resizing pool...', type: 'prompt' },
      { text: 'Database pool size updated to 150 connections.', type: 'success' },
      { text: 'API call POST /api/v1/payroll/calculate (Status: 200)', type: 'info' }
    ];

    let logIndex = 0;
    
    function addLogLine() {
      // Keep console lines below 8 to prevent scrolling overflow
      if (consoleLinesContainer.children.length >= 7) {
        consoleLinesContainer.removeChild(consoleLinesContainer.children[0]);
      }

      const log = logsList[logIndex];
      const timeStr = new Date().toLocaleTimeString().split(' ')[0];
      const lineDiv = document.createElement('div');
      lineDiv.className = 'console-line';
      
      let classType = 'console-info';
      if (log.type === 'success') classType = 'console-success';
      if (log.type === 'prompt') classType = 'console-prompt';

      lineDiv.innerHTML = `<span class="console-prompt">&gt;</span> [${timeStr}] <span class="${classType}">${log.text}</span>`;
      consoleLinesContainer.appendChild(lineDiv);

      logIndex = (logIndex + 1) % logsList.length;
    }

    // Initialize with 3 lines
    for (let i = 0; i < 3; i++) {
      addLogLine();
    }

    // Stream logs every 3.5s
    setInterval(addLogLine, 3500);
  }

  // Recruiter Form Demo Request Handling
  const demoForm = document.getElementById('saas-demo-form');
  const formStatus = document.getElementById('form-status');

  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        showStatus('Please specify all inputs.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showStatus('Please input a valid email.', 'error');
        return;
      }

      const submitBtn = demoForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing request...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        showStatus(`Thank you, ${name}! Your inquiry request has been dispatched. I will contact you shortly.`, 'success');
        demoForm.reset();
      }, 1500);
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function showStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = `form-status ${type}`;
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (type === 'success') {
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 8000);
    }
  }
});
