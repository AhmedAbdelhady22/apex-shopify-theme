/**
 * APEX THEME - Product Media Gallery
 * Image gallery/slider with thumbnails and touch support
 */

class ProductMediaGallery extends HTMLElement {
    constructor() {
        super();
        this.mainContainer = this.querySelector('[data-media-main]');
        this.mediaItems = this.querySelectorAll('[data-media-id]');
        this.thumbnails = this.querySelectorAll('[data-thumbnail-for]');
        this.prevBtn = this.querySelector('[data-gallery-prev]');
        this.nextBtn = this.querySelector('[data-gallery-next]');

        this.currentIndex = 0;
        this.totalItems = this.mediaItems.length;

        if (this.totalItems <= 1) return;

        this.setupEventListeners();
        this.setupTouchSupport();
    }

    setupEventListeners() {
        // Thumbnail clicks
        this.thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => this.goTo(index));
        });

        // Navigation buttons
        this.prevBtn?.addEventListener('click', () => this.prev());
        this.nextBtn?.addEventListener('click', () => this.next());

        // Keyboard navigation
        this.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
    }

    setupTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;
        const swipeThreshold = 50;

        this.mainContainer?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.mainContainer?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX, swipeThreshold);
        }, { passive: true });
    }

    handleSwipe(startX, endX, threshold) {
        const diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.next();
            } else {
                this.prev();
            }
        }
    }

    goTo(index) {
        if (index < 0 || index >= this.totalItems) return;

        this.currentIndex = index;

        // Update media items
        this.mediaItems.forEach((item, i) => {
            item.classList.toggle('is-active', i === index);
            item.setAttribute('aria-hidden', i !== index);
        });

        // Update thumbnails
        this.thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('is-active', i === index);
            thumb.setAttribute('aria-selected', i === index);
        });

        // Scroll thumbnail into view
        this.thumbnails[index]?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });

        // Update navigation state
        this.updateNavigation();

        // Emit event for variant image matching
        this.dispatchEvent(new CustomEvent('mediachange', {
            detail: { index, mediaId: this.mediaItems[index]?.dataset.mediaId }
        }));
    }

    prev() {
        const newIndex = this.currentIndex <= 0 ? this.totalItems - 1 : this.currentIndex - 1;
        this.goTo(newIndex);
    }

    next() {
        const newIndex = this.currentIndex >= this.totalItems - 1 ? 0 : this.currentIndex + 1;
        this.goTo(newIndex);
    }

    updateNavigation() {
        // Could add disabled states for non-looping galleries
    }

    // External method for variant changes
    setActiveMedia(mediaId) {
        const index = [...this.mediaItems].findIndex(item => item.dataset.mediaId === mediaId);
        if (index !== -1) {
            this.goTo(index);
        }
    }
}

customElements.define('product-media-gallery', ProductMediaGallery);

/**
 * Product Zoom Modal
 * Opens full-size images in a lightbox
 */
class ProductZoom extends HTMLElement {
    constructor() {
        super();
        this.modal = null;
        this.currentIndex = 0;
        this.images = [];

        this.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-zoom-trigger]');
            if (trigger) {
                this.open(trigger.dataset.zoomIndex || 0);
            }
        });
    }

    connectedCallback() {
        // Collect all zoomable images
        this.images = [...this.querySelectorAll('[data-zoom-image]')].map(img => ({
            src: img.dataset.zoomSrc || img.src,
            alt: img.alt
        }));
    }

    open(index = 0) {
        this.currentIndex = parseInt(index);

        // Create modal
        this.modal = document.createElement('div');
        this.modal.className = 'product-zoom-modal';
        this.modal.innerHTML = `
      <div class="product-zoom-modal__overlay" data-zoom-close></div>
      <div class="product-zoom-modal__content">
        <button class="product-zoom-modal__close" data-zoom-close aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
        ${this.images.length > 1 ? `
          <button class="product-zoom-modal__nav product-zoom-modal__nav--prev" data-zoom-prev aria-label="Previous">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button class="product-zoom-modal__nav product-zoom-modal__nav--next" data-zoom-next aria-label="Next">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        ` : ''}
        <img class="product-zoom-modal__image" src="${this.images[this.currentIndex].src}" alt="${this.images[this.currentIndex].alt}">
      </div>
    `;

        document.body.appendChild(this.modal);
        document.body.style.overflow = 'hidden';

        // Event listeners
        this.modal.querySelector('[data-zoom-close]')?.addEventListener('click', () => this.close());
        this.modal.querySelector('[data-zoom-prev]')?.addEventListener('click', () => this.prev());
        this.modal.querySelector('[data-zoom-next]')?.addEventListener('click', () => this.next());

        // Keyboard
        this.keyHandler = (e) => {
            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        };
        document.addEventListener('keydown', this.keyHandler);

        // Animation
        requestAnimationFrame(() => this.modal.classList.add('is-open'));
    }

    close() {
        this.modal?.classList.remove('is-open');
        document.removeEventListener('keydown', this.keyHandler);

        setTimeout(() => {
            this.modal?.remove();
            document.body.style.overflow = '';
        }, 300);
    }

    prev() {
        this.currentIndex = this.currentIndex <= 0 ? this.images.length - 1 : this.currentIndex - 1;
        this.updateImage();
    }

    next() {
        this.currentIndex = this.currentIndex >= this.images.length - 1 ? 0 : this.currentIndex + 1;
        this.updateImage();
    }

    updateImage() {
        const img = this.modal?.querySelector('.product-zoom-modal__image');
        if (img) {
            img.src = this.images[this.currentIndex].src;
            img.alt = this.images[this.currentIndex].alt;
        }
    }
}

customElements.define('product-zoom', ProductZoom);
