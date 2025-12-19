/**
 * APEX THEME - Cart Drawer JavaScript
 * Handles cart drawer functionality and AJAX updates
 */

class CartDrawer {
    constructor() {
        this.drawer = document.getElementById('CartDrawer');
        this.body = this.drawer?.querySelector('[data-cart-drawer-body]');

        if (!this.drawer) return;

        this.bindEvents();
    }

    bindEvents() {
        // Quantity changes
        this.drawer.addEventListener('change', async (e) => {
            const input = e.target.closest('[data-quantity-input]');
            if (input) {
                await this.updateQuantity(input.dataset.key, parseInt(input.value));
            }
        });

        // Remove item
        this.drawer.addEventListener('click', async (e) => {
            const removeBtn = e.target.closest('[data-remove-item]');
            if (removeBtn) {
                await this.updateQuantity(removeBtn.dataset.key, 0);
            }
        });

        // Cart note
        let noteTimeout;
        this.drawer.addEventListener('input', (e) => {
            const noteInput = e.target.closest('[data-cart-note]');
            if (noteInput) {
                clearTimeout(noteTimeout);
                noteTimeout = setTimeout(() => {
                    this.updateNote(noteInput.value);
                }, 500);
            }
        });
    }

    async updateQuantity(key, quantity) {
        try {
            const response = await fetch(window.routes.cart_change_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    id: key,
                    quantity: quantity
                })
            });

            const cart = await response.json();

            if (cart.errors) {
                throw new Error(cart.errors);
            }

            this.updateCartUI(cart);
            this.updateHeaderCartCount(cart.item_count);

        } catch (error) {
            console.error('Cart update error:', error);
            alert(window.cartStrings?.error || 'Error updating cart');
        }
    }

    async updateNote(note) {
        try {
            await fetch(window.routes.cart_update_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ note })
            });
        } catch (error) {
            console.error('Note update error:', error);
        }
    }

    updateCartUI(cart) {
        // Update subtotal
        const subtotal = this.drawer.querySelector('[data-cart-subtotal]');
        if (subtotal) {
            subtotal.textContent = this.formatMoney(cart.total_price);
        }

        // If cart is empty, refresh the drawer content
        if (cart.item_count === 0) {
            this.refreshDrawer();
            return;
        }

        // Update item quantities and prices
        const items = cart.items;
        items.forEach(item => {
            const itemEl = this.drawer.querySelector(`[data-key="${item.key}"]`);
            if (itemEl) {
                const quantityInput = itemEl.querySelector('[data-quantity-input]');
                if (quantityInput && parseInt(quantityInput.value) !== item.quantity) {
                    quantityInput.value = item.quantity;
                }
            }
        });

        // Remove items that are no longer in cart
        const itemEls = this.drawer.querySelectorAll('[data-cart-item]');
        itemEls.forEach(el => {
            const key = el.dataset.key;
            const exists = items.some(item => item.key === key);
            if (!exists) {
                el.remove();
            }
        });
    }

    updateHeaderCartCount(count) {
        const countEl = document.querySelector('[data-cart-count]');
        if (countEl) {
            countEl.textContent = count;
            countEl.classList.toggle('is-hidden', count === 0);
        }
    }

    formatMoney(cents) {
        // Simple money formatting - in production, use Shopify's money format
        return '$' + (cents / 100).toFixed(2);
    }

    async refreshDrawer() {
        try {
            const response = await fetch('/?sections=cart-drawer');
            const data = await response.json();

            if (data['cart-drawer']) {
                const temp = document.createElement('div');
                temp.innerHTML = data['cart-drawer'];
                const newBody = temp.querySelector('[data-cart-drawer-body]');
                const newFooter = temp.querySelector('.cart-drawer__footer');

                if (this.body && newBody) {
                    this.body.innerHTML = newBody.innerHTML;
                }

                const currentFooter = this.drawer.querySelector('.cart-drawer__footer');
                if (currentFooter) {
                    currentFooter.remove();
                }
                if (newFooter) {
                    this.drawer.appendChild(newFooter);
                }
            }
        } catch (error) {
            console.error('Drawer refresh error:', error);
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new CartDrawer();
});
