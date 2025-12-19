/**
 * APEX THEME - Predictive Search
 * Provides instant search suggestions as user types
 */

class PredictiveSearch extends HTMLElement {
    constructor() {
        super();
        this.input = this.querySelector('[data-predictive-search-input]');
        this.results = this.querySelector('[data-predictive-search-results]');
        this.abortController = null;
        this.searchTerm = '';

        if (!this.input || !this.results) return;

        this.setupEventListeners();
    }

    connectedCallback() {
        // Loaded from within search modal
    }

    setupEventListeners() {
        this.input.addEventListener('input', Apex.debounce(() => this.onInput(), 300));
        this.input.addEventListener('focus', () => this.onFocus());

        // Keyboard navigation
        this.addEventListener('keydown', (e) => this.onKeydown(e));

        // Close on click outside
        document.addEventListener('click', (e) => {
            if (!this.contains(e.target)) {
                this.close();
            }
        });
    }

    onInput() {
        const searchTerm = this.input.value.trim();

        if (searchTerm.length === 0) {
            this.close();
            return;
        }

        if (searchTerm === this.searchTerm) return;
        this.searchTerm = searchTerm;

        this.getSearchResults(searchTerm);
    }

    onFocus() {
        if (this.searchTerm.length > 0 && this.results.innerHTML.length > 0) {
            this.open();
        }
    }

    async getSearchResults(searchTerm) {
        // Abort previous request
        if (this.abortController) {
            this.abortController.abort();
        }
        this.abortController = new AbortController();

        this.results.classList.add('is-loading');

        try {
            const response = await fetch(
                `${window.routes.predictive_search_url}?q=${encodeURIComponent(searchTerm)}&resources[type]=product,article,collection,page&resources[limit]=4&section_id=predictive-search`,
                { signal: this.abortController.signal }
            );

            if (!response.ok) throw new Error(response.status);

            const text = await response.text();
            const html = new DOMParser().parseFromString(text, 'text/html');
            const resultsMarkup = html.querySelector('#shopify-section-predictive-search')?.innerHTML;

            if (resultsMarkup) {
                this.results.innerHTML = resultsMarkup;
                this.open();
            }

        } catch (error) {
            if (error.name === 'AbortError') return;
            console.error('Predictive search error:', error);
            this.close();
        } finally {
            this.results.classList.remove('is-loading');
        }
    }

    onKeydown(event) {
        if (!this.results.classList.contains('is-open')) return;

        const focusableElements = [...this.results.querySelectorAll('a, button')];
        const currentIndex = focusableElements.indexOf(document.activeElement);

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                if (currentIndex < focusableElements.length - 1) {
                    focusableElements[currentIndex + 1]?.focus();
                } else {
                    focusableElements[0]?.focus();
                }
                break;

            case 'ArrowUp':
                event.preventDefault();
                if (currentIndex > 0) {
                    focusableElements[currentIndex - 1]?.focus();
                } else {
                    this.input.focus();
                }
                break;

            case 'Escape':
                event.preventDefault();
                this.input.value = '';
                this.close();
                this.input.focus();
                break;
        }
    }

    open() {
        this.results.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
    }

    close() {
        this.results.classList.remove('is-open');
        this.setAttribute('aria-expanded', 'false');
    }
}

customElements.define('predictive-search', PredictiveSearch);
