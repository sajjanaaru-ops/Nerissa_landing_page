/**
 * Nerissa Landing Page — Interactive Product Previews & Waitlist Validation
 */
(function () {
  'use strict';

  /**
   * Backend Integration Point
   * Set WAITLIST_ENDPOINT to your API URL (e.g. 'https://api.nerissa.in/waitlist')
   * to enable live registration persistence. While null, submissions are validated
   * locally and clearly reported as preview-only (never falsely marked as saved).
   */
  const WAITLIST_ENDPOINT = null;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Main Dashboard Sidebar Preview Interaction
     ------------------------------------------------------------------------ */
  const dashboardTabs = document.querySelectorAll('[data-dashboard-tab]');
  dashboardTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dashboardTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
    });
  });

  /* ------------------------------------------------------------------------
     3. AI Clerk Category Tabs
     ------------------------------------------------------------------------ */
  const clerkTabs = document.querySelectorAll('[data-clerk-tab]');
  const clerkSections = document.querySelectorAll('[data-clerk-section]');

  clerkTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.clerkTab;
      clerkTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      clerkSections.forEach((section) => {
        const show = target === 'all' || section.dataset.clerkSection === target;
        section.hidden = !show;
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Drafting Agent Interactions
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.pref-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const active = pill.getAttribute('aria-pressed') === 'true';
      pill.setAttribute('aria-pressed', String(!active));
      pill.classList.toggle('is-active', !active);
    });
  });

  const suggestionCards = document.querySelectorAll('[data-suggestion]');
  const suggestionCount = document.getElementById('suggestionCount');
  const draftPara3 = document.getElementById('draft-para-3');

  const updateSuggestionCounter = () => {
    if (!suggestionCount) return;
    const remaining = document.querySelectorAll('[data-suggestion]:not([hidden]):not(.is-applied)').length;
    suggestionCount.textContent = `${remaining} pending`;
  };

  suggestionCards.forEach((card, index) => {
    const dismissBtn = card.querySelector('.js-dismiss-suggestion');
    const applyBtn = card.querySelector('.js-apply-suggestion');

    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        card.hidden = true;
        updateSuggestionCounter();
      });
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        card.classList.add('is-applied');
        applyBtn.textContent = 'Applied';
        applyBtn.disabled = true;
        if (dismissBtn) dismissBtn.hidden = true;

        if (index === 0 && draftPara3) {
          draftPara3.innerHTML =
            '<strong>3. BRIEF FACTS:</strong> That Respondent No. 1 issued the impugned Show Cause Notice dated 14.11.2025 (Annexure A-1) strictly in compliance with Section 80 CPC notice timelines, affording the Petitioner thirty (30) days to submit a comprehensive reply.';
        }
        updateSuggestionCounter();
      });
    }
  });

  /* ------------------------------------------------------------------------
     5. Research Agent Citation Copy
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-cite-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const citation = btn.dataset.citation;
      if (!citation) return;
      try {
        await navigator.clipboard.writeText(citation);
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = citation;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Document Intelligence Extraction Tabs
     ------------------------------------------------------------------------ */
  const intelTabs = document.querySelectorAll('[data-intel-tab]');
  const intelPanels = document.querySelectorAll('[data-intel-panel]');

  intelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.intelTab;
      intelTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      intelPanels.forEach((panel) => {
        const active = panel.dataset.intelPanel === target;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Accessible Waitlist Form Validation & Integration Point
     ------------------------------------------------------------------------ */
  const form = document.getElementById('waitlistForm');
  const statusBox = document.getElementById('waitlistStatus');
  const submitBtn = document.getElementById('waitlistSubmitBtn');

  if (form) {
    const controls = Array.from(form.querySelectorAll('input, select'));
    const touched = new WeakSet();

    const setFieldErrorState = (field, showError) => {
      const errorId = field.dataset.error;
      const errorEl = errorId ? document.getElementById(errorId) : null;

      field.classList.toggle('user-invalid-fallback', showError);
      field.setAttribute('aria-invalid', showError ? 'true' : 'false');

      if (errorEl) {
        errorEl.hidden = !showError;
      }

      if (errorId) {
        const ids = (field.getAttribute('aria-describedby') || '')
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (showError) ids.push(errorId);
        if (ids.length) {
          field.setAttribute('aria-describedby', ids.join(' '));
        } else {
          field.removeAttribute('aria-describedby');
        }
      }
    };

    controls.forEach((field) => {
      field.setAttribute('aria-invalid', 'false');

      field.addEventListener('blur', () => {
        touched.add(field);
        setFieldErrorState(field, !field.validity.valid);
      });

      field.addEventListener('input', () => {
        if (touched.has(field) && field.validity.valid) {
          setFieldErrorState(field, false);
        }
      });

      field.addEventListener('change', () => {
        if (touched.has(field)) {
          setFieldErrorState(field, !field.validity.valid);
        }
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      let firstInvalid = null;
      controls.forEach((field) => {
        touched.add(field);
        const invalid = !field.validity.valid;
        setFieldErrorState(field, invalid);
        if (invalid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const payload = {
        fullName: form.fullName.value.trim(),
        emailAddress: form.emailAddress.value.trim(),
        professionalRole: form.professionalRole.value,
      };

      if (!WAITLIST_ENDPOINT) {
        statusBox.hidden = false;
        statusBox.textContent =
          `Preview mode: "${payload.fullName}" (${payload.professionalRole}) passed validation, ` +
          'but no backend waitlist endpoint is configured yet so this registration was not saved.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      try {
        const response = await fetch(WAITLIST_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        statusBox.hidden = false;
        statusBox.textContent = 'Early access request received. We will follow up by email.';
        form.reset();
        controls.forEach((field) => setFieldErrorState(field, false));
      } catch (err) {
        statusBox.hidden = false;
        statusBox.textContent =
          'Unable to submit registration right now. Please try again later.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Get Early Access';
      }
    });
  }
})();

