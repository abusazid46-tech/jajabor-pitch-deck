// Jajabor Assamese AI — Presentation Controller
document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentIndex = 0;

  // Elements
  const currentCounter = document.getElementById('current-slide-num');
  const totalCounter = document.getElementById('total-slides-num');
  const progressBar = document.getElementById('progress-bar-fill');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const overviewDrawer = document.getElementById('overview-drawer');
  const overviewGrid = document.getElementById('overview-grid');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesBody = document.getElementById('notes-body');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const timerDisplay = document.getElementById('presentation-timer');

  // Presentation Timer
  let secondsElapsed = 0;
  setInterval(() => {
    secondsElapsed++;
    const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
    const secs = String(secondsElapsed % 60).padStart(2, '0');
    if (timerDisplay) timerDisplay.textContent = `${mins}:${secs}`;
  }, 1000);

  // Initialize total count
  if (totalCounter) totalCounter.textContent = totalSlides;

  // Populate overview drawer
  slides.forEach((slide, idx) => {
    const titleEl = slide.querySelector('.slide-title-group h2') || slide.querySelector('h1');
    const title = titleEl ? titleEl.innerText : `Slide ${idx + 1}`;
    const categoryEl = slide.querySelector('.slide-category');
    const cat = categoryEl ? categoryEl.innerText.trim() : `Section ${idx + 1}`;

    const card = document.createElement('div');
    card.className = `overview-thumbnail ${idx === 0 ? 'active' : ''}`;
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <div class="thumb-num">${String(idx + 1).padStart(2, '0')} · ${cat}</div>
      <div class="thumb-title">${title}</div>
    `;
    card.addEventListener('click', () => {
      goToSlide(idx);
      closeOverview();
    });
    overviewGrid.appendChild(card);
  });

  function updateOverviewSelection() {
    const thumbs = overviewGrid.querySelectorAll('.overview-thumbnail');
    thumbs.forEach((thumb, idx) => {
      if (idx === currentIndex) {
        thumb.classList.add('active');
      } else {
        thumb.classList.remove('active');
      }
    });
  }

  function updateNotes() {
    const activeSlide = slides[currentIndex];
    const notesData = activeSlide.getAttribute('data-notes') || 'No jury speaking notes for this slide.';
    if (notesBody) {
      notesBody.innerHTML = notesData;
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;

    slides[currentIndex].classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');

    // Scroll slide to top in case it was scrolled down
    slides[currentIndex].scrollTop = 0;

    // Update UI counters
    if (currentCounter) currentCounter.textContent = currentIndex + 1;
    if (progressBar) {
      const pct = ((currentIndex + 1) / totalSlides) * 100;
      progressBar.style.width = `${pct}%`;
    }

    // Update buttons state
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === totalSlides - 1;

    updateOverviewSelection();
    updateNotes();
  }

  // Next / Prev triggers
  function nextSlide() {
    if (currentIndex < totalSlides - 1) goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    if (currentIndex > 0) goToSlide(currentIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  // Overview Drawer Toggle
  function openOverview() {
    overviewDrawer.classList.add('active');
  }

  function closeOverview() {
    overviewDrawer.classList.remove('active');
  }

  const overviewBtn = document.getElementById('toggle-overview-btn');
  const closeOverviewBtn = document.getElementById('close-overview-btn');
  if (overviewBtn) overviewBtn.addEventListener('click', () => {
    if (overviewDrawer.classList.contains('active')) closeOverview();
    else openOverview();
  });
  if (closeOverviewBtn) closeOverviewBtn.addEventListener('click', closeOverview);

  // Notes Drawer Toggle
  const notesBtn = document.getElementById('toggle-notes-btn');
  const closeNotesBtn = document.getElementById('close-notes-btn');
  if (notesBtn) notesBtn.addEventListener('click', () => {
    notesDrawer.classList.toggle('active');
  });
  if (closeNotesBtn) closeNotesBtn.addEventListener('click', () => {
    notesDrawer.classList.remove('active');
  });

  // Fullscreen Toggle
  const fullscreenBtn = document.getElementById('toggle-fullscreen-btn');
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => console.log(err));
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Print PDF Trigger
  const printBtn = document.getElementById('print-deck-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Lightbox Modal for Real Screenshots
  const clickableFrames = document.querySelectorAll('.product-frame');
  clickableFrames.forEach(frame => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      const title = frame.getAttribute('data-title') || 'Product Live Interface';
      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxTitle) lightboxTitle.textContent = title;
        lightboxModal.classList.add('active');
      }
    });
  });

  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    // If modal or overview is open, Escape closes them
    if (e.key === 'Escape') {
      if (lightboxModal && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
        return;
      }
      if (overviewDrawer && overviewDrawer.classList.contains('active')) {
        closeOverview();
        return;
      }
      if (notesDrawer && notesDrawer.classList.contains('active')) {
        notesDrawer.classList.remove('active');
        return;
      }
    }

    // Overview toggle shortcut
    if (e.key === 'o' || e.key === 'O') {
      if (overviewDrawer.classList.contains('active')) closeOverview();
      else openOverview();
      return;
    }

    // Notes toggle shortcut
    if (e.key === 'n' || e.key === 'N') {
      notesDrawer.classList.toggle('active');
      return;
    }

    // Fullscreen shortcut
    if (e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
      return;
    }

    // Slide navigation
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      nextSlide();
    } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    }
  });

  // Swipe support for touch screens
  let touchStartX = 0;
  window.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  window.addEventListener('touchend', e => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  // Initial load
  goToSlide(0);
});
