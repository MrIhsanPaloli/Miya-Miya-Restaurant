document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. HEADER SCROLL EFFECT & SCROLL BACK TO TOP
     ========================================================================== */
  const header = document.querySelector('.main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     2. MOBILE NAVIGATION MENU
     ========================================================================== */
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.querySelector('.mobile-nav-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Toggle body scroll locking
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  menuToggle.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close menu when a link is clicked
      if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  /* ==========================================================================
     3. ACTIVE NAVIGATION LINK TRACKING
     ========================================================================== */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function makeNavActive() {
    let scrollPos = window.scrollY + 200; // Offset for header height

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        const targetId = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          // Add active to matching href (or home if target is empty/home)
          if (link.getAttribute('href') === `#${targetId}` || (targetId === 'home' && link.getAttribute('href') === '#')) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', makeNavActive);

  /* ==========================================================================
     4. SIGNATURE MENU FILTERING
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      menuItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        // Premium fade transition
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || filterValue === category) {
            item.style.display = 'flex';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  /* ==========================================================================
     5. STATS ANIMATED COUNTERS
     ========================================================================== */
  const statCards = document.querySelectorAll('.stat-card');
  let animationTriggered = false;

  function animateStats() {
    const statsSection = document.querySelector('#why-us');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0;

    if (isVisible && !animationTriggered) {
      animationTriggered = true;
      
      const counters = document.querySelectorAll('.stat-number');
      counters.forEach(counter => {
        const targetString = counter.getAttribute('data-target');
        const targetNum = parseFloat(targetString);
        const isDecimal = targetString.includes('.');
        let count = 0;
        const speed = 1500; // Duration of animation in ms
        const increment = targetNum / (speed / 16); // 16ms per frame roughly

        function updateCount() {
          count += increment;
          if (count < targetNum) {
            if (isDecimal) {
              counter.innerText = count.toFixed(1);
            } else {
              counter.innerText = Math.floor(count);
            }
            // Retain % and min signs
            if (targetString.includes('%')) {
              counter.innerText += '%';
            } else if (targetString.includes(' min')) {
              counter.innerText += ' min';
            } else if (targetString.includes('+')) {
              counter.innerText += '+';
            }
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = targetString;
          }
        }
        updateCount();
      });
    }
  }

  window.addEventListener('scroll', animateStats);

  /* ==========================================================================
     6. GALLERY LIGHTBOX & INTERACTIVE FILTERING
     ========================================================================== */
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  let currentGalleryIndex = 0;
  let gallerySources = [];

  // Re-build sources array based on currently visible elements to enable seamless sliding
  function rebuildGallerySources() {
    gallerySources = [];
    const visibleCards = Array.from(galleryCards).filter(card => card.style.display !== 'none');
    
    visibleCards.forEach((card, index) => {
      const src = card.getAttribute('data-src');
      const caption = card.querySelector('.gallery-card-info h3').innerText;
      gallerySources.push({ src, caption, element: card });
    });
  }

  // Bind click events to gallery cards
  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      rebuildGallerySources();
      const src = card.getAttribute('data-src');
      currentGalleryIndex = gallerySources.findIndex(item => item.src === src);
      if (currentGalleryIndex !== -1) {
        openLightbox();
      }
    });
  });

  function openLightbox() {
    updateLightboxContent();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = ''; // Release background scroll
  }

  function updateLightboxContent() {
    if (gallerySources.length === 0) return;
    const item = gallerySources[currentGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.innerText = item.caption;
  }

  function showNextImage() {
    if (gallerySources.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % gallerySources.length;
    updateLightboxContent();
  }

  function showPrevImage() {
    if (gallerySources.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + gallerySources.length) % gallerySources.length;
    updateLightboxContent();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNextImage);
  lightboxPrev.addEventListener('click', showPrevImage);

  // Close when clicking outside content wrapper
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // Gallery Interactive Filtering Logic
  const galleryFilterButtons = document.querySelectorAll('.gallery-filter-btn');
  
  galleryFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
      galleryFilterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-gallery-filter');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-gallery-category');
        
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || filterValue === category) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  /* ==========================================================================
     7. REVIEWS SLIDER
     ========================================================================== */
  const slides = document.querySelectorAll('.review-card');
  const dots = document.querySelectorAll('.dot');
  const sliderWrapper = document.querySelector('.reviews-wrapper');
  let currentSlide = 0;
  let slideInterval;

  function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
  }

  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 6000); // 6 seconds auto-scroll
  }

  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopSlideShow();
      currentSlide = parseInt(dot.getAttribute('data-index'));
      updateSlider();
      startSlideShow();
    });
  });

  // Pause slideshow on hover
  const sliderContainer = document.querySelector('.reviews-slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopSlideShow);
    sliderContainer.addEventListener('mouseleave', startSlideShow);
    startSlideShow();
  }

  /* ==========================================================================
     8. RESERVATION FORM VALIDATION & MODAL SUCCESS
     ========================================================================== */
  const bookingForm = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  // Set minimum date picker constraint to Today
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Live element validations
  function validateField(inputEl, conditionFn) {
    const formGroup = inputEl.closest('.form-group');
    if (conditionFn(inputEl)) {
      formGroup.classList.remove('invalid');
      return true;
    } else {
      formGroup.classList.add('invalid');
      return false;
    }
  }

  // Submit trigger validation
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('full-name');
    const phoneInput = document.getElementById('phone-number');
    const guestsInput = document.getElementById('guests');
    const dateInput = document.getElementById('booking-date');
    const timeInput = document.getElementById('booking-time');

    const isNameValid = validateField(nameInput, el => el.value.trim().length >= 3);
    const isPhoneValid = validateField(phoneInput, el => /^[6-9]\d{9}$/.test(el.value.trim()));
    const isGuestsValid = validateField(guestsInput, el => el.value !== "");
    const isDateValid = validateField(dateInput, el => el.value !== "");
    const isTimeValid = validateField(timeInput, el => {
      if (el.value === "") return false;
      const hours = parseInt(el.value.split(':')[0]);
      // Open 11:00 AM to 11:00 PM (Last booking 10:30 PM = 22:30)
      return hours >= 11 && hours <= 22;
    });

    if (isNameValid && isPhoneValid && isGuestsValid && isDateValid && isTimeValid) {

        const customerName = nameInput.value.trim();
        const customerPhone = phoneInput.value.trim();
        const customerGuests = guestsInput.options[guestsInput.selectedIndex].text;
        const customerDate = dateInput.value;
        const customerTime = timeInput.value;

        const message =
      `🍽️ NEW TABLE RESERVATION

      👤 Name: ${customerName}
      📞 Phone: ${customerPhone}
      👥 Guests: ${customerGuests}
      📅 Date: ${customerDate}
      ⏰ Time: ${customerTime}`;

        // Restaurant WhatsApp Number
        const whatsappNumber = "917592051010";

        window.open(
          `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
          "_blank"
        );

        // Success Modal
        document.getElementById('summary-name').innerText = customerName;
        document.getElementById('summary-date').innerText = customerDate;
        document.getElementById('summary-time').innerText = customerTime;
        document.getElementById('summary-guests').innerText = customerGuests;
        document.getElementById('summary-phone').innerText = `+91 ${customerPhone}`;

        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        bookingForm.reset();
        document.querySelectorAll('.form-group')
          .forEach(group => group.classList.remove('invalid'));
      }
  });

  closeSuccessBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close success modal when clicking outside
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  /* ==========================================================================
     9. SCROLL REVEAL (INTERSECTION OBSERVER)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once animated, no need to observe again
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
});
