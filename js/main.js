/* =========================================================
   CREA PRIMARY SCHOOL — INTERACTIVE UI & SHARED COMPONENTS
   ========================================================= */

(function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const logoSVG = `
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 10.5C5 8.8 6.4 7.5 8.2 7.5H15V24.5H8.2C6.4 24.5 5 23.2 5 21.5V10.5Z" fill="#FFFFFF" fill-opacity="0.95"/>
      <path d="M27 10.5C27 8.8 25.6 7.5 23.8 7.5H17V24.5H23.8C25.6 24.5 27 23.2 27 21.5V10.5Z" fill="#FFD166"/>
      <circle cx="16" cy="5" r="2.6" fill="#A8D5BA"/>
    </svg>
  `;

  function isActive(href) {
    return currentPage === href ? "active" : "";
  }

  function isGroupActive(pages) {
    return pages.includes(currentPage) ? "active" : "";
  }

  // 1. Inject Shared Header & Top Bar
  function renderHeader() {
    const headerMount = document.getElementById("site-header-mount");
    if (!headerMount) return;

    const s = window.CREA_DATA.school;
    headerMount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <span class="admission-pill">ADMISSIONS OPEN ${s.session}</span>
            <span>Nursery to Standard 5 • Safe, Joyful & Future-Ready Learning</span>
          </div>
          <div class="top-bar-right">
            <a href="tel:${s.phone.replace(/\s+/g, '')}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ${s.phone}</a>
            <a href="mailto:${s.email}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ${s.email}</a>
          </div>
        </div>
        <div class="top-bar-marquee" aria-label="Admissions notice and contact details">
          <div class="top-bar-marquee-track">
            <span class="top-bar-marquee-group">
              <span class="top-bar-marquee-item"><span class="admission-pill">ADMISSIONS OPEN ${s.session}</span></span>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <span class="top-bar-marquee-item">Nursery to Standard 5 • Safe, Joyful & Future-Ready Learning</span>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <a class="top-bar-marquee-item" href="tel:${s.phone.replace(/\s+/g, '')}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ${s.phone}</a>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <a class="top-bar-marquee-item" href="mailto:${s.email}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ${s.email}</a>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
            </span>
            <span class="top-bar-marquee-group" aria-hidden="true">
              <span class="top-bar-marquee-item"><span class="admission-pill">ADMISSIONS OPEN ${s.session}</span></span>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <span class="top-bar-marquee-item">Nursery to Standard 5 • Safe, Joyful & Future-Ready Learning</span>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <a class="top-bar-marquee-item" href="tel:${s.phone.replace(/\s+/g, '')}" tabindex="-1"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ${s.phone}</a>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
              <a class="top-bar-marquee-item" href="mailto:${s.email}" tabindex="-1"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ${s.email}</a>
              <span class="top-bar-marquee-sep" aria-hidden="true"></span>
            </span>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="index.html" class="brand" aria-label="Crea Primary School Home">
            <div class="brand-logo">${logoSVG}</div>
            <div class="brand-text">
              <span class="brand-name">Crea Primary School</span>
              <span class="brand-tagline">Nursery to Standard 5</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            <div class="nav-item">
              <a class="nav-link ${isActive('index.html')}" href="index.html">Home</a>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isGroupActive(['about.html','vision-mission.html','principal.html','teachers.html'])}" href="about.html">About <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('about.html')}" href="about.html">About Our School</a>
                <a class="dropdown-link ${isActive('vision-mission.html')}" href="vision-mission.html">Vision & Mission</a>
                <a class="dropdown-link ${isActive('principal.html')}" href="principal.html">Principal's Message</a>
                <a class="dropdown-link ${isActive('teachers.html')}" href="teachers.html">Our Teachers</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isGroupActive(['academics.html','programs.html'])}" href="academics.html">Academics <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('academics.html')}" href="academics.html">Academic Framework</a>
                <a class="dropdown-link ${isActive('programs.html')}" href="programs.html">Classes & Programs (Nursery–Std 5)</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isGroupActive(['facilities.html','activities.html','gallery.html'])}" href="facilities.html">Campus Life <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('facilities.html')}" href="facilities.html">Facilities & Safety</a>
                <a class="dropdown-link ${isActive('activities.html')}" href="activities.html">Activities & Events</a>
                <a class="dropdown-link ${isActive('gallery.html')}" href="gallery.html">Photo Gallery</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isGroupActive(['testimonials.html','news.html'])}" href="news.html">Community <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('testimonials.html')}" href="testimonials.html">Parent Testimonials</a>
                <a class="dropdown-link ${isActive('news.html')}" href="news.html">News & Announcements</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isActive('admissions.html')}" href="admissions.html">Admissions</a>
            </div>

            <div class="nav-item">
              <a class="nav-link ${isActive('contact.html')}" href="contact.html">Contact</a>
            </div>
          </nav>

          <div class="nav-actions">
            <button type="button" class="btn btn-outline btn-sm" data-open-visit>Book Visit</button>
            <a href="admissions.html#enquiry-form" class="btn btn-primary btn-sm">Apply Now</a>
            <button type="button" class="mobile-toggle" id="mobileMenuOpen" aria-label="Open menu"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg></button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-header">
            <strong>Crea Primary School</strong>
            <button type="button" class="modal-close" style="position:static" id="mobileMenuClose" aria-label="Close menu"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
          </div>
          <a class="mobile-nav-link ${isActive('index.html')}" href="index.html">Home</a>
          <div class="mobile-nav-title">About Us</div>
          <a class="mobile-nav-link ${isActive('about.html')}" href="about.html">About Our School</a>
          <a class="mobile-nav-link ${isActive('vision-mission.html')}" href="vision-mission.html">Vision & Mission</a>
          <a class="mobile-nav-link ${isActive('principal.html')}" href="principal.html">Principal's Message</a>
          <a class="mobile-nav-link ${isActive('teachers.html')}" href="teachers.html">Our Teachers</a>
          <div class="mobile-nav-title">Academics & Campus</div>
          <a class="mobile-nav-link ${isActive('academics.html')}" href="academics.html">Academics</a>
          <a class="mobile-nav-link ${isActive('programs.html')}" href="programs.html">Classes & Programs</a>
          <a class="mobile-nav-link ${isActive('facilities.html')}" href="facilities.html">Facilities</a>
          <a class="mobile-nav-link ${isActive('activities.html')}" href="activities.html">Activities & Events</a>
          <a class="mobile-nav-link ${isActive('gallery.html')}" href="gallery.html">Gallery</a>
          <div class="mobile-nav-title">Parents & Admissions</div>
          <a class="mobile-nav-link ${isActive('admissions.html')}" href="admissions.html">Admissions</a>
          <a class="mobile-nav-link ${isActive('testimonials.html')}" href="testimonials.html">Parent Testimonials</a>
          <a class="mobile-nav-link ${isActive('news.html')}" href="news.html">News & Announcements</a>
          <a class="mobile-nav-link ${isActive('contact.html')}" href="contact.html">Contact Us</a>
          <div style="margin-top:20px; display:grid; gap:10px;">
            <button type="button" class="btn btn-yellow" data-open-visit>Schedule Campus Visit</button>
            <a href="admissions.html#enquiry-form" class="btn btn-primary">Admission Enquiry</a>
          </div>
        </div>
      </div>
    `;
  }

  // 2. Inject Shared Footer, Campus Visit Modal & Floating WhatsApp
  function renderFooterAndModals() {
    const footerMount = document.getElementById("site-footer-mount");
    if (!footerMount) return;

    const s = window.CREA_DATA.school;
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:16px;">
                <div class="brand-logo">${logoSVG}</div>
                <div class="brand-text">
                  <span class="brand-name" style="color:#FFFFFF;">Crea Primary School</span>
                  <span class="brand-tagline" style="color:#A8D8F0;">Where Little Minds Grow Into Big Dreams.</span>
                </div>
              </a>
              <p style="font-size:0.93rem; line-height:1.7; margin-bottom:18px;">
                A nurturing, future-focused pre-primary and primary institution dedicated to academic excellence, emotional wellbeing, creativity, and uncompromising child safety.
              </p>
              <button type="button" class="btn btn-yellow btn-sm" data-open-visit>Schedule a Campus Visit</button>
            </div>

            <div>
              <h4>About Crea</h4>
              <div class="footer-links">
                <a href="about.html">About Our School</a>
                <a href="vision-mission.html">Vision & Mission</a>
                <a href="principal.html">Principal's Message</a>
                <a href="teachers.html">Our Teachers</a>
                <a href="testimonials.html">Parent Testimonials</a>
              </div>
            </div>

            <div>
              <h4>Academics & Life</h4>
              <div class="footer-links">
                <a href="academics.html">Academic Framework</a>
                <a href="programs.html">Classes (Nursery – Std 5)</a>
                <a href="facilities.html">Facilities & Safety</a>
                <a href="activities.html">Activities & Events</a>
                <a href="gallery.html">Campus Gallery</a>
                <a href="news.html">News & Announcements</a>
              </div>
            </div>

            <div>
              <h4>Contact & Admissions</h4>
              <div class="footer-links">
                <a href="admissions.html">Admissions ${s.session}</a>
                <a href="contact.html">Contact Us</a>
                <span><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> ${s.address}</span>
                <a href="tel:${s.phone.replace(/\s+/g, '')}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ${s.phone}</a>
                <a href="mailto:${s.email}"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ${s.email}</a>
                <span><svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${s.hours}</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 Crea Primary School. All Rights Reserved.</span>
            <span>Safe Campus • CCTV Monitored • Joyful Learning</span>
          </div>
        </div>
      </footer>

      <a class="whatsapp-float" href="https://wa.me/${s.whatsapp}?text=Hello%20Crea%20Primary%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions." target="_blank" rel="noopener" aria-label="WhatsApp Admission Enquiry">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
        <span>WhatsApp Enquiry</span>
      </a>

      <div class="modal-backdrop" id="visitModal" aria-hidden="true">
        <div class="modal-box" role="dialog" aria-labelledby="visitModalTitle">
          <button type="button" class="modal-close" id="closeVisitModal" aria-label="Close modal"><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
          <span class="eyebrow yellow">Personalized Guided Tour</span>
          <h3 id="visitModalTitle" style="font-size:1.55rem; margin-bottom:8px;">Schedule a Campus Visit</h3>
          <p style="color:var(--text-muted); margin-bottom:20px;">Explore our classrooms, library, play zones, and meet our admissions counselor in person.</p>
          <form id="visitBookingForm" novalidate>
            <div class="form-grid">
              <div class="form-group">
                <label for="visitParent">Parent's Name *</label>
                <input class="form-control" id="visitParent" required placeholder="e.g., Priya Sharma" />
                <span class="error-msg">Please enter your name.</span>
              </div>
              <div class="form-group">
                <label for="visitPhone">Mobile Number *</label>
                <input class="form-control" id="visitPhone" type="tel" required placeholder="10-digit mobile number" />
                <span class="error-msg">Enter a valid 10-digit mobile number.</span>
              </div>
              <div class="form-group">
                <label for="visitClass">Applying For Class *</label>
                <select class="form-control" id="visitClass" required>
                  <option value="">Select Class</option>
                  <option>Nursery</option>
                  <option>Junior KG</option>
                  <option>Senior KG</option>
                  <option>Standard 1</option>
                  <option>Standard 2</option>
                  <option>Standard 3</option>
                  <option>Standard 4</option>
                  <option>Standard 5</option>
                </select>
                <span class="error-msg">Please select a class.</span>
              </div>
              <div class="form-group">
                <label for="visitDate">Preferred Date *</label>
                <input class="form-control" id="visitDate" type="date" required />
                <span class="error-msg">Please pick a preferred date.</span>
              </div>
              <div class="form-group full">
                <label for="visitSlot">Preferred Time Slot</label>
                <select class="form-control" id="visitSlot">
                  <option>Morning (9:30 AM – 11:00 AM)</option>
                  <option>Mid-Day (11:30 AM – 1:00 PM)</option>
                  <option>Afternoon (2:00 PM – 3:15 PM)</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; margin-top:18px;">Confirm Campus Visit</button>
            <div class="form-status" id="visitStatus"></div>
          </form>
        </div>
      </div>
    `;
  }

  // 3. Global Interactions
  function initInteractions() {
    // Sticky header shadow
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    });

    // Mobile drawer
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const toggleDrawer = (open) => {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
    };
    if (openBtn) openBtn.addEventListener("click", () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (drawer) {
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) toggleDrawer(false);
      });
    }

    // Campus Visit Modal
    const visitModal = document.getElementById("visitModal");
    const closeVisit = document.getElementById("closeVisitModal");
    const openVisitModal = () => {
      toggleDrawer(false);
      if (visitModal) {
        visitModal.classList.add("open");
        visitModal.setAttribute("aria-hidden", "false");
      }
    };
    const closeVisitModal = () => {
      if (visitModal) {
        visitModal.classList.remove("open");
        visitModal.setAttribute("aria-hidden", "true");
      }
    };
    document.querySelectorAll("[data-open-visit]").forEach((btn) => {
      btn.addEventListener("click", openVisitModal);
    });
    if (closeVisit) closeVisit.addEventListener("click", closeVisitModal);
    if (visitModal) {
      visitModal.addEventListener("click", (e) => {
        if (e.target === visitModal) closeVisitModal();
      });
    }

    // Bind Visit Form Validation
    bindValidatedForm("visitBookingForm", "visitStatus", (form) => {
      const name = form.querySelector("#visitParent").value.trim();
      const date = form.querySelector("#visitDate").value;
      return `Thank you, ${name}! Your campus visit for ${date} has been requested. Our Admissions Office will confirm your slot via call/WhatsApp shortly.`;
    });

    // FAQ Accordion
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.contains("open");

        document.querySelectorAll(".accordion-item.open").forEach((openItem) => {
          openItem.classList.remove("open");
          openItem.querySelector(".accordion-panel").style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });

    // Prospectus Download Trigger
    document.querySelectorAll("[data-download-prospectus]").forEach((btn) => {
      btn.addEventListener("click", downloadProspectus);
    });
  }

  // Shared Form Validation Helper
  window.bindValidatedForm = function (formId, statusId, successBuilder) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll("[required]").forEach((field) => {
        const group = field.closest(".form-group");
        const val = field.value.trim();
        let fieldValid = val.length > 0;

        if (fieldValid && field.type === "email") {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }
        if (fieldValid && field.type === "tel") {
          fieldValid = /^[0-9+\-\s]{10,15}$/.test(val);
        }

        if (group) group.classList.toggle("has-error", !fieldValid);
        field.classList.toggle("error", !fieldValid);
        if (!fieldValid) valid = false;
      });

      if (!valid) return;

      const statusEl = document.getElementById(statusId);
      if (statusEl) {
        statusEl.textContent = successBuilder(form);
        statusEl.className = "form-status success";
      }
      form.reset();
    });
  };

  // Downloadable Prospectus Generator (creates clean HTML prospectus file download)
  function downloadProspectus() {
    const s = window.CREA_DATA.school;
    const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>Crea Primary School Prospectus ${s.session}</title>
<style>
  body{font-family:Segoe UI,Arial,sans-serif;color:#263449;max-width:820px;margin:40px auto;padding:0 24px;line-height:1.65;}
  h1,h2{color:#4385C5;} .badge{background:#FFD166;padding:4px 12px;border-radius:20px;font-weight:700;font-size:13px;}
  table{width:100%;border-collapse:collapse;margin:16px 0;} th,td{border:1px solid #d9e6f2;padding:10px;text-align:left;}
  th{background:#4385C5;color:#fff;} .box{background:#F4F9FE;padding:18px;border-radius:12px;margin:18px 0;}
</style></head><body>
<span class="badge">ADMISSIONS PROSPECTUS ${s.session}</span>
<h1>Crea Primary School</h1>
<p><strong>${s.tagline}</strong></p>
<p>Nursery • Junior KG • Senior KG • Standard 1 to Standard 5</p>
<div class="box"><h2>About Us</h2><p>Crea Primary School provides joyful, safe, and academically strong early childhood and primary education with smart classrooms, a 1:15 student-teacher focus, GPS transport, and 24/7 CCTV safety.</p></div>
<h2>Sample Annual Fee Structure (${s.session})</h2>
<table>
  <tr><th>Program</th><th>Admission Fee (One-Time)</th><th>Tuition Fee (Quarterly)</th><th>Activity & Books (Annual)</th></tr>
  <tr><td>Nursery / Jr. KG / Sr. KG</td><td>₹ 15,000</td><td>₹ 14,500</td><td>₹ 6,500</td></tr>
  <tr><td>Standard 1 to Standard 3</td><td>₹ 18,000</td><td>₹ 16,500</td><td>₹ 7,500</td></tr>
  <tr><td>Standard 4 & Standard 5</td><td>₹ 18,000</td><td>₹ 17,800</td><td>₹ 8,200</td></tr>
</table>
<h2>Contact & Campus Visits</h2>
<p><strong>Address:</strong> ${s.address}<br><strong>Phone:</strong> ${s.phone}<br><strong>Email:</strong> ${s.email}</p>
</body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Crea-Primary-School-Prospectus-2026-27.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooterAndModals();
    initInteractions();
  });
})();
