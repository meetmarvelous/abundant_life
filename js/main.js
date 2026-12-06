/**
 * Main Interactive Application Logic
 * RCCG Abundant Life Area, Sabo, Oyo
 * Official Parish Programme Schedule & 2026 Holy Ghost Congress
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initScrollReveal();
  initServiceCountdown();
  initCongressBannerCountdown();
  initPrayerAndContactForms();
  initBackToTop();
});

/* ==========================================================
   1. Mobile Navigation & Drawer
   ========================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const closeBtn = document.getElementById('mobileMenuClose');
  const menuDrawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileOverlay');

  if (!toggleBtn || !menuDrawer) return;

  function openMenu() {
    menuDrawer.classList.remove('translate-x-full');
    menuDrawer.classList.add('translate-x-0');
    if (overlay) {
      overlay.classList.remove('hidden');
      setTimeout(() => overlay.classList.add('opacity-100'), 10);
    }
    document.body.style.overflow = 'hidden';
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    menuDrawer.classList.remove('translate-x-0');
    menuDrawer.classList.add('translate-x-full');
    if (overlay) {
      overlay.classList.remove('opacity-100');
      setTimeout(() => overlay.classList.add('hidden'), 300);
    }
    document.body.style.overflow = '';
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menuDrawer.classList.contains('translate-x-full')) {
      closeMenu();
    }
  });

  menuDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================
   2. Header Scroll Effect
   ========================================================== */
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('shadow-sm', 'bg-white/95', 'backdrop-blur-md');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('shadow-sm');
      if (header.dataset.transparent === 'true') {
        header.classList.remove('bg-white/95', 'backdrop-blur-md');
        header.classList.add('bg-transparent');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================
   3. Intersection Observer for Scroll Reveals
   ========================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  reveals.forEach(el => observer.observe(el));
}

/* ==========================================================
   4. Dynamic Church Service & 2026 Congress Countdown
   Matches Official RCCG Parish Programme Schedule:
   - Sunday: Workers' Prayer (7:00-8:00 AM), Sunday School (8:00-9:00 AM),
             Sunday Worship Service (9:00-11:00 AM), House Fellowship (5:00-6:00 PM)
             (1st Sunday: Thanksgiving & National Online 8:00 AM-12:00 PM)
   - 1st Day of Month: Begin the Month with Jesus (6:00-7:00 AM)
   - 1st Friday of Month: Holy Ghost Service (7:00 PM - Dawn)
   - Tuesday: Digging Deep (5:00-6:00 PM)
   - Thursday: Faith Clinic (5:00-6:00 PM)
   - Saturday: Evangelism / Outreach (4:00-5:30 PM), Choir / Workers' Rehearsal (5:30-7:00 PM)
   - 2026 Holy Ghost Congress: "The Lord of Hosts" (Dec 7 - 12, 2026 @ 6:00 PM daily)
   ========================================================== */
function getNextParishGathering(now) {
  const candidates = [];

  for (let offset = 0; offset <= 32; offset++) {
    const dayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const dow = dayDate.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    const dom = dayDate.getDate();
    const isFirstWeek = dom <= 7;

    const addCandidate = (hour, minute, name, timeStr, badgeText = 'Next Parish Service') => {
      const target = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), hour, minute, 0, 0);
      if (target.getTime() > now.getTime()) {
        candidates.push({ date: target, name, timeStr, badgeText });
      }
    };

    // 1st Day of the Month: Begin the Month with Jesus (Command the Month)
    if (dom === 1) {
      addCandidate(6, 0, 'Begin the Month with Jesus', '1st of Month • 6:00 AM – 7:00 AM', 'Monthly Programme');
    }

    // Sunday Programmes
    if (dow === 0) {
      addCandidate(7, 0, "Workers' Prayer Meeting", 'Sunday • 7:00 AM – 8:00 AM', 'Weekly Parish');
      if (isFirstWeek) {
        addCandidate(8, 0, 'Thanksgiving & National Online Service', '1st Sunday • 8:00 AM – 12:00 PM', 'Monthly Thanksgiving');
      } else {
        addCandidate(8, 0, 'Sunday School', 'Sunday • 8:00 AM – 9:00 AM', 'Weekly Parish');
        addCandidate(9, 0, 'Sunday Worship Service', 'Sunday • 9:00 AM – 11:00 AM', 'Weekly Parish');
      }
      addCandidate(17, 0, 'House Fellowship', 'Sunday • 5:00 PM – 6:00 PM', 'Weekly Parish');
    }

    // Tuesday: Digging Deep (5:00 PM - 6:00 PM)
    if (dow === 2) {
      addCandidate(17, 0, 'Digging Deep (Bible Study)', 'Tuesday • 5:00 PM – 6:00 PM', 'Weekly Parish');
    }

    // Thursday: Faith Clinic (5:00 PM - 6:00 PM)
    if (dow === 4) {
      addCandidate(17, 0, 'Faith Clinic (Miracle & Prayer)', 'Thursday • 5:00 PM – 6:00 PM', 'Weekly Parish');
    }

    // 1st Friday: Holy Ghost Service (7:00 PM to Dawn)
    if (dow === 5 && isFirstWeek) {
      const monthName = dayDate.toLocaleString('en-US', { month: 'long' });
      const title = dayDate.getMonth() === 2
        ? 'Special Holy Ghost Service (Redemption City)'
        : `${monthName} Holy Ghost Service`;
      addCandidate(19, 0, title, '1st Friday • 7:00 PM – Dawn', 'Redemption City Live');
    }

    // Saturday: Evangelism / Outreach & Choir / Workers' Rehearsal
    if (dow === 6) {
      addCandidate(16, 0, 'Evangelism / Outreach', 'Saturday • 4:00 PM – 5:30 PM', 'Weekly Parish');
      addCandidate(17, 30, "Choir / Workers' Rehearsal", 'Saturday • 5:30 PM – 7:00 PM', 'Weekly Parish');
    }
  }

  candidates.sort((a, b) => a.date.getTime() - b.date.getTime());
  return candidates[0] || null;
}

function getNextMajorEvent(now) {
  // 2026 Holy Ghost Congress: Mon Dec 7 – Sat Dec 12, 2026 (closing Sun Dec 13)
  const congressOpening = new Date(2026, 11, 7, 18, 0, 0, 0);
  const congressEnd = new Date(2026, 11, 13, 12, 0, 0, 0);

  if (now.getTime() < congressOpening.getTime()) {
    return {
      date: congressOpening,
      name: '2026 Holy Ghost Congress: "The Lord of Hosts"',
      timeStr: 'Dec 7–12 • 6:00 PM Daily',
      badgeText: 'Redemption City'
    };
  }

  if (now.getTime() <= congressEnd.getTime()) {
    // Find next 6:00 PM session during Congress (Dec 7-12) or Dec 13 8:00 AM Closing Thanksgiving
    for (let day = 7; day <= 12; day++) {
      const session = new Date(2026, 11, day, 18, 0, 0, 0);
      if (session.getTime() > now.getTime()) {
        const isVigil = day === 11;
        return {
          date: session,
          name: isVigil
            ? 'Congress All-Night Holy Ghost Service Vigil'
            : `2026 Congress Day ${day - 6}: "The Lord of Hosts"`,
          timeStr: isVigil ? 'Fri, Dec 11 • 6:00 PM – Dawn' : `Dec ${day} • 6:00 PM Daily`,
          badgeText: 'Congress Live Week'
        };
      }
    }
    return {
      date: new Date(2026, 11, 13, 8, 0, 0, 0),
      name: '2026 Congress Closing Thanksgiving Session',
      timeStr: 'Sun, Dec 13 • 8:00 AM',
      badgeText: 'Congress Finale'
    };
  }

  // Seasonal Dec 2026 events after Congress
  const letsGoFishingStart = new Date(2026, 11, 22, 8, 0, 0, 0);
  if (now.getTime() < letsGoFishingStart.getTime()) {
    return {
      date: letsGoFishingStart,
      name: "Let's Go A Fishing (Christmas Outreach)",
      timeStr: 'Dec 22–27 • 8:00 AM – 1:00 PM',
      badgeText: 'Seasonal Outreach'
    };
  }

  const crossover = new Date(2026, 11, 31, 21, 0, 0, 0);
  if (now.getTime() < crossover.getTime()) {
    return {
      date: crossover,
      name: 'Watchnight / Crossover Service',
      timeStr: 'Dec 31 • 9:00 PM – 1:00 AM',
      badgeText: 'Crossover Night'
    };
  }

  // Fallback for 2027+: next 1st Friday Holy Ghost Service
  for (let offset = 0; offset <= 35; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 19, 0, 0, 0);
    if (d.getDay() === 5 && d.getDate() <= 7 && d.getTime() > now.getTime()) {
      const m = d.toLocaleString('en-US', { month: 'long' });
      return {
        date: d,
        name: `${m} Holy Ghost Service (Redemption City)`,
        timeStr: '1st Friday • 7:00 PM – Dawn',
        badgeText: 'Redemption City'
      };
    }
  }

  return getNextParishGathering(now);
}

function initServiceCountdown() {
  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minsEl = document.getElementById('countMins');
  const secsEl = document.getElementById('countSecs');
  const serviceNameEl = document.getElementById('upcomingServiceName');
  const serviceTimeEl = document.getElementById('upcomingServiceTime');
  const badgeEl = document.getElementById('upcomingServiceBadge');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  let countdownMode = 'parish'; // 'parish' or 'congress'
  const tabButtons = document.querySelectorAll('.countdown-mode-btn');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      countdownMode = btn.dataset.mode || 'parish';
      tabButtons.forEach(b => {
        if (b === btn) {
          b.classList.add('bg-amber-500', 'text-slate-950', 'shadow-sm');
          b.classList.remove('text-slate-300', 'hover:text-white');
        } else {
          b.classList.remove('bg-amber-500', 'text-slate-950', 'shadow-sm');
          b.classList.add('text-slate-300', 'hover:text-white');
        }
      });
      update();
    });
  });

  function update() {
    const now = new Date();
    const target = countdownMode === 'congress'
      ? getNextMajorEvent(now)
      : getNextParishGathering(now);

    if (!target) return;

    if (serviceNameEl) serviceNameEl.textContent = target.name;
    if (serviceTimeEl) serviceTimeEl.textContent = target.timeStr;
    if (badgeEl) badgeEl.textContent = target.badgeText;

    const diff = target.date.getTime() - now.getTime();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================
   5. Dedicated 2026 Congress Spotlight Countdown (Events Page)
   ========================================================== */
function initCongressBannerCountdown() {
  const daysEl = document.getElementById('congressDays');
  const hoursEl = document.getElementById('congressHours');
  const minsEl = document.getElementById('congressMins');
  const secsEl = document.getElementById('congressSecs');
  const statusEl = document.getElementById('congressCountdownLabel');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function updateCongress() {
    const now = new Date();
    const nextEvent = getNextMajorEvent(now);
    if (!nextEvent) return;

    if (statusEl) statusEl.textContent = `${nextEvent.name} (${nextEvent.timeStr})`;

    const diff = nextEvent.date.getTime() - now.getTime();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    daysEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
    hoursEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
    minsEl.textContent = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, '0');
    secsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }

  updateCongress();
  setInterval(updateCongress, 1000);
}

/* ==========================================================
   6. Interactive Contact & Prayer Request Forms
   - Prayer Request submits as a formatted WhatsApp message to +2348060134395
   ========================================================== */
function initPrayerAndContactForms() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg> Submitting...
        `;
      }

      setTimeout(() => {
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
        showToast('Thank you! Your message has been received. We will get in touch with you shortly.');
      }, 900);
    });
  }

  const prayerForm = document.getElementById('prayerForm');
  if (prayerForm) {
    prayerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('prayerName')?.value || '').trim() || 'Confidential / Anonymous';
      const phone = (document.getElementById('prayerPhone')?.value || '').trim() || 'Not provided';
      const categorySelect = document.getElementById('prayerCategory');
      const category = categorySelect && categorySelect.selectedIndex >= 0
        ? categorySelect.options[categorySelect.selectedIndex].text
        : 'General Prayer';
      const details = (document.getElementById('prayerDetails')?.value || '').trim();

      const whatsappMessage = [
        '*PRAYER REQUEST — RCCG Abundant Life Area, Oyo*',
        '',
        `*Name:* ${name}`,
        `*Phone / WhatsApp:* ${phone}`,
        `*Category:* ${category}`,
        '',
        '*Prayer Petition:*',
        details
      ].join('\n');

      const whatsappUrl = `https://wa.me/2348060134395?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      prayerForm.reset();
      showToast('Opening WhatsApp to send your prayer request to our ministerial team (+234 806 013 4395).');
    });
  }
}

/* ==========================================================
   7. Minimalist Toast Notification
   ========================================================== */
function showToast(message, duration = 4500) {
  let toast = document.getElementById('toastMessage');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastMessage';
    toast.className = 'fixed bottom-6 right-4 sm:right-6 z-50 max-w-[calc(100vw-2rem)] sm:max-w-md bg-slate-900 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700/50';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
    </div>
    <div class="text-sm font-medium pr-2">${message}</div>
    <button onclick="this.parentElement.classList.remove('show')" class="text-slate-400 hover:text-white ml-auto">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>
  `;

  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* ==========================================================
   8. Back to Top Button
   ========================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Copy address utility
window.copyChurchAddress = function() {
  const address = "RCCG Abundant Life Area, Apata Landlord, Along Oke Mogi, Sabo, Oyo, Oyo State, Nigeria";
  navigator.clipboard.writeText(address).then(() => {
    showToast("Address copied to clipboard!");
  }).catch(() => {
    showToast(address);
  });
};
