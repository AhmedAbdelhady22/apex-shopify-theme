/**
 * APEX THEME - Focus Trap Utility
 * Traps focus within modal/drawer for accessibility
 */

class FocusTrap {
    constructor(element) {
        this.element = element;
        this.firstFocusable = null;
        this.lastFocusable = null;
        this.handleKeydown = this.handleKeydown.bind(this);
    }

    activate() {
        this.updateFocusableElements();
        document.addEventListener('keydown', this.handleKeydown);

        // Focus first focusable element
        if (this.firstFocusable) {
            this.firstFocusable.focus();
        }
    }

    deactivate() {
        document.removeEventListener('keydown', this.handleKeydown);
    }

    updateFocusableElements() {
        const focusableSelectors = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled]):not([type="hidden"])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ].join(',');

        const focusables = [...this.element.querySelectorAll(focusableSelectors)]
            .filter(el => el.offsetParent !== null); // Visible only

        this.firstFocusable = focusables[0];
        this.lastFocusable = focusables[focusables.length - 1];
    }

    handleKeydown(event) {
        if (event.key !== 'Tab') return;

        // Update in case elements changed visibility
        this.updateFocusableElements();

        if (event.shiftKey) {
            // Shift + Tab
            if (document.activeElement === this.firstFocusable) {
                event.preventDefault();
                this.lastFocusable?.focus();
            }
        } else {
            // Tab
            if (document.activeElement === this.lastFocusable) {
                event.preventDefault();
                this.firstFocusable?.focus();
            }
        }
    }
}

// Attach to window for global use
window.FocusTrap = FocusTrap;

/**
 * Announce to screen readers
 */
function announceToScreenReader(message, priority = 'polite') {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.classList.add('visually-hidden');
    document.body.appendChild(announcer);

    // Delay to ensure announcement
    setTimeout(() => {
        announcer.textContent = message;
    }, 100);

    // Clean up
    setTimeout(() => {
        announcer.remove();
    }, 1000);
}

window.announceToScreenReader = announceToScreenReader;
