/**
 * APEX THEME - Global JavaScript
 * Utility functions and base functionality
 */

// Debounce utility
function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

// Throttle utility
function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Fetch configuration for Shopify API calls
function fetchConfig(type = 'json') {
  return {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json', 
      'Accept': `application/${type}` 
    }
  };
}

// Custom element base class
class ApexElement extends HTMLElement {
  constructor() {
    super();
    this.abortController = new AbortController();
  }
  
  connectedCallback() {
    // Override in child classes
  }
  
  disconnectedCallback() {
    this.abortController.abort();
  }
  
  qsa(selector) {
    return this.querySelectorAll(selector);
  }
  
  qs(selector) {
    return this.querySelector(selector);
  }
}

// Focus trap for modals/drawers
class FocusTrap {
  constructor(element) {
    this.element = element;
    this.firstFocusable = null;
    this.lastFocusable = null;
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }
  
  activate() {
    const focusableElements = this.element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    this.firstFocusable = focusableElements[0];
    this.lastFocusable = focusableElements[focusableElements.length - 1];
    
    this.element.addEventListener('keydown', this.handleKeyDown);
    this.firstFocusable.focus();
  }
  
  deactivate() {
    this.element.removeEventListener('keydown', this.handleKeyDown);
  }
  
  handleKeyDown(event) {
    if (event.key !== 'Tab') return;
    
    if (event.shiftKey) {
      if (document.activeElement === this.firstFocusable) {
        event.preventDefault();
        this.lastFocusable.focus();
      }
    } else {
      if (document.activeElement === this.lastFocusable) {
        event.preventDefault();
        this.firstFocusable.focus();
      }
    }
  }
}

// Scroll reveal animation observer
class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('[data-animate]');
    if (this.elements.length === 0) return;
    
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.elements.forEach(el => el.classList.add('is-visible'));
      return;
    }
    
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    
    this.elements.forEach(el => this.observer.observe(el));
  }
}

// Drawer component
class ApexDrawer extends ApexElement {
  constructor() {
    super();
    this.overlay = document.getElementById('shopify-section-overlay');
  }
  
  connectedCallback() {
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    // Close on overlay click
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close(), { signal: this.abortController.signal });
    }
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    }, { signal: this.abortController.signal });
  }
  
  open() {
    this.setAttribute('open', '');
    this.overlay?.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    
    this.focusTrap = new FocusTrap(this);
    this.focusTrap.activate();
    
    this.dispatchEvent(new CustomEvent('drawer:open'));
  }
  
  close() {
    this.removeAttribute('open');
    this.overlay?.classList.remove('is-active');
    document.body.style.overflow = '';
    
    this.focusTrap?.deactivate();
    
    this.dispatchEvent(new CustomEvent('drawer:close'));
  }
  
  isOpen() {
    return this.hasAttribute('open');
  }
  
  toggle() {
    this.isOpen() ? this.close() : this.open();
  }
}

customElements.define('apex-drawer', ApexDrawer);

// Modal component
class ApexModal extends ApexElement {
  constructor() {
    super();
    this.overlay = document.getElementById('shopify-section-overlay');
  }
  
  connectedCallback() {
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    // Close button
    this.qsa('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => this.close(), { signal: this.abortController.signal });
    });
    
    // Click outside to close
    this.addEventListener('click', (e) => {
      if (e.target === this) this.close();
    }, { signal: this.abortController.signal });
    
    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    }, { signal: this.abortController.signal });
  }
  
  open() {
    this.setAttribute('open', '');
    this.overlay?.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    
    this.focusTrap = new FocusTrap(this);
    this.focusTrap.activate();
    
    this.dispatchEvent(new CustomEvent('modal:open'));
  }
  
  close() {
    this.removeAttribute('open');
    this.overlay?.classList.remove('is-active');
    document.body.style.overflow = '';
    
    this.focusTrap?.deactivate();
    
    this.dispatchEvent(new CustomEvent('modal:close'));
  }
  
  isOpen() {
    return this.hasAttribute('open');
  }
}

customElements.define('apex-modal', ApexModal);

// Collapsible/Accordion component
class ApexCollapsible extends ApexElement {
  connectedCallback() {
    this.trigger = this.qs('[data-collapsible-trigger]');
    this.content = this.qs('[data-collapsible-content]');
    
    if (!this.trigger || !this.content) return;
    
    this.trigger.addEventListener('click', () => this.toggle(), { signal: this.abortController.signal });
    
    // Set initial state
    if (!this.hasAttribute('open')) {
      this.content.style.height = '0';
      this.content.style.overflow = 'hidden';
    }
  }
  
  toggle() {
    this.hasAttribute('open') ? this.close() : this.open();
  }
  
  open() {
    this.setAttribute('open', '');
    this.trigger.setAttribute('aria-expanded', 'true');
    
    const height = this.content.scrollHeight;
    this.content.style.height = height + 'px';
    
    this.content.addEventListener('transitionend', () => {
      this.content.style.height = 'auto';
      this.content.style.overflow = '';
    }, { once: true });
  }
  
  close() {
    this.removeAttribute('open');
    this.trigger.setAttribute('aria-expanded', 'false');
    
    const height = this.content.scrollHeight;
    this.content.style.height = height + 'px';
    this.content.offsetHeight; // Force reflow
    this.content.style.height = '0';
    this.content.style.overflow = 'hidden';
  }
}

customElements.define('apex-collapsible', ApexCollapsible);

// Quantity input component
class QuantityInput extends ApexElement {
  connectedCallback() {
    this.input = this.qs('input');
    this.minusBtn = this.qs('[data-quantity-minus]');
    this.plusBtn = this.qs('[data-quantity-plus]');
    
    if (!this.input) return;
    
    this.min = parseInt(this.input.min) || 1;
    this.max = parseInt(this.input.max) || 9999;
    
    this.minusBtn?.addEventListener('click', () => this.decrease(), { signal: this.abortController.signal });
    this.plusBtn?.addEventListener('click', () => this.increase(), { signal: this.abortController.signal });
    this.input.addEventListener('change', () => this.validate(), { signal: this.abortController.signal });
  }
  
  get value() {
    return parseInt(this.input.value) || this.min;
  }
  
  set value(val) {
    this.input.value = val;
    this.input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  
  increase() {
    if (this.value < this.max) {
      this.value = this.value + 1;
    }
  }
  
  decrease() {
    if (this.value > this.min) {
      this.value = this.value - 1;
    }
  }
  
  validate() {
    let val = this.value;
    if (val < this.min) val = this.min;
    if (val > this.max) val = this.max;
    if (this.input.value !== String(val)) {
      this.input.value = val;
    }
  }
}

customElements.define('quantity-input', QuantityInput);

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new ScrollReveal();
});

// Export utilities
window.Apex = {
  debounce,
  throttle,
  fetchConfig,
  FocusTrap
};
