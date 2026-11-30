/**
 * Shravan Kolekar - Portfolio JavaScript
 * Features:
 *  - Dynamic Typing Effect
 *  - Dark / Light Theme Toggle with LocalStorage
 *  - Responsive Mobile Navigation
 *  - Smooth Scroll & Active Nav Highlighting
 *  - Back-to-Top Button
 *  - Quick Email Clipboard Copy
 *  - Contact Form Handling with Web3Forms & Direct Mailto Fallback
 *  - Dynamic API Key Management
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Dynamic Typing Effect
  // ==========================================
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'Frappe & ERPNext Developer',
    'Python & Django Specialist',
    'Full Stack Web Developer',
    'Custom Script & Report Builder',
    'REST API & Backend Engineer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at the end of word
      isDeleting = true;
      typingSpeed = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // ==========================================
  // 2. Theme Switcher (Dark / Light Mode)
  // ==========================================
  const themeBtn = document.getElementById('theme-btn');
  const htmlRoot = document.documentElement;

  // Retrieve saved preference or default to 'dark'
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio_theme', newTheme);
    });
  }

  // ==========================================
  // 3. Mobile Navigation & Hamburger Menu
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('open')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 4. Active Nav Highlighting on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);
  highlightNavOnScroll();

  // ==========================================
  // 5. Back-to-Top Button
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 6. Quick Email Copy to Clipboard
  // ==========================================
  const quickEmailCopy = document.getElementById('quick-email-copy');
  const copyTooltip = document.getElementById('copy-tooltip');

  if (quickEmailCopy) {
    quickEmailCopy.addEventListener('click', () => {
      const email = 'kolekarshravan31@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        if (copyTooltip) {
          copyTooltip.classList.add('show');
          setTimeout(() => {
            copyTooltip.classList.remove('show');
          }, 2000);
        }
      }).catch(err => {
        console.error('Failed to copy email:', err);
      });
    });
  }

  // ==========================================
  // 7. Dynamic API Key Accordion & Storage
  // ==========================================
  const apiKeyToggle = document.getElementById('api-key-toggle');
  const apiKeyBox = document.getElementById('api-key-box');
  const customAccessKeyInput = document.getElementById('custom-access-key');
  const saveApiKeyBtn = document.getElementById('save-api-key-btn');
  const apiStatusBadge = document.getElementById('api-status-badge');
  const apiAccessKeyInput = document.getElementById('api_access_key');

  // Load saved key from localStorage if exists
  const savedKey = localStorage.getItem('shravan_web3forms_key') || '';
  if (savedKey) {
    if (customAccessKeyInput) customAccessKeyInput.value = savedKey;
    if (apiAccessKeyInput) apiAccessKeyInput.value = savedKey;
    if (apiStatusBadge) {
      apiStatusBadge.textContent = 'Key Active';
      apiStatusBadge.style.color = 'var(--success)';
      apiStatusBadge.style.background = 'rgba(16, 185, 129, 0.2)';
    }
  }

  if (apiKeyToggle && apiKeyBox) {
    apiKeyToggle.addEventListener('click', () => {
      apiKeyBox.classList.toggle('open');
    });
  }

  if (saveApiKeyBtn && customAccessKeyInput) {
    saveApiKeyBtn.addEventListener('click', () => {
      const keyVal = customAccessKeyInput.value.trim();
      if (keyVal) {
        localStorage.setItem('shravan_web3forms_key', keyVal);
        if (apiAccessKeyInput) apiAccessKeyInput.value = keyVal;
        if (apiStatusBadge) {
          apiStatusBadge.textContent = 'Key Active';
          apiStatusBadge.style.color = 'var(--success)';
          apiStatusBadge.style.background = 'rgba(16, 185, 129, 0.2)';
        }
        alert('API Key saved successfully! Messages will now be delivered via your Web3Forms access key.');
      } else {
        localStorage.removeItem('shravan_web3forms_key');
        if (apiAccessKeyInput) apiAccessKeyInput.value = '';
        if (apiStatusBadge) {
          apiStatusBadge.textContent = 'Default Config';
          apiStatusBadge.style.color = 'var(--warning)';
          apiStatusBadge.style.background = 'rgba(245, 158, 11, 0.2)';
        }
        alert('Custom API key cleared.');
      }
    });
  }

  // ==========================================
  // 8. Contact Form Submission
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formAlert = document.getElementById('form-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      const accessKey = apiAccessKeyInput ? apiAccessKeyInput.value.trim() : '';

      // Basic client validation
      if (!name || !email || !message) {
        showAlert('Please fill in all required fields.', 'error');
        return;
      }

      // UI state: loading
      toggleSubmitLoading(true);
      hideAlert();

      // If an access key is provided, use Web3Forms API
      if (accessKey) {
        try {
          const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              access_key: accessKey,
              name: name,
              email: email,
              subject: subject || 'Portfolio Message',
              message: message,
              to: 'kolekarshravan31@gmail.com'
            })
          });

          const result = await response.json();

          if (response.status === 200 && result.success) {
            showAlert('Thank you, ' + name + '! Your message has been sent successfully to kolekarshravan31@gmail.com. I will get back to you soon!', 'success');
            contactForm.reset();
          } else {
            console.warn('Web3Forms response:', result);
            handleFallback(name, email, subject, message, result.message || 'API rejected the request');
          }
        } catch (error) {
          console.error('Network Error:', error);
          handleFallback(name, email, subject, message, 'Network connection issue');
        } finally {
          toggleSubmitLoading(false);
        }
      } else {
        // No custom key has been entered yet:
        // Offer instant 1-click fallback to mail client and prompt to add their free key
        toggleSubmitLoading(false);
        handleFallback(name, email, subject, message, 'Web3Forms API key not configured yet.');
      }
    });
  }

  function toggleSubmitLoading(isLoading) {
    if (!submitBtn) return;
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    if (isLoading) {
      submitBtn.disabled = true;
      if (btnText) btnText.classList.add('hidden');
      if (btnSpinner) btnSpinner.classList.remove('hidden');
    } else {
      submitBtn.disabled = false;
      if (btnText) btnText.classList.remove('hidden');
      if (btnSpinner) btnSpinner.classList.add('hidden');
    }
  }

  function showAlert(message, type) {
    if (!formAlert) return;
    formAlert.className = `form-alert ${type}`;
    formAlert.innerHTML = message;
    formAlert.classList.remove('hidden');
  }

  function hideAlert() {
    if (!formAlert) return;
    formAlert.classList.add('hidden');
  }

  function handleFallback(name, senderEmail, subject, message, reason) {
    const mailtoUrl = `mailto:kolekarshravan31@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    )}`;

    const fallbackHtml = `
      <div style="margin-bottom: 0.6rem;">
        <strong>Notice:</strong> ${reason}
      </div>
      <div>
        You can send this message right now via your default email application:
      </div>
      <div style="margin-top: 0.8rem;">
        <a href="${mailtoUrl}" class="btn btn-sm btn-primary" style="display:inline-block; text-decoration:none;">
          <i class="fa-solid fa-paper-plane"></i> Click here to Send via Email
        </a>
      </div>
      <div style="margin-top: 0.7rem; font-size: 0.82rem; opacity: 0.85;">
        <em>Tip:</em> To enable seamless automatic sending directly inside this web page, click <strong>"Email API Key Settings"</strong> above and paste your free Web3Forms access key.
      </div>
    `;

    showAlert(fallbackHtml, 'error');
  }

  // ==========================================
  // 9. Footer Current Year
  // ==========================================
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
