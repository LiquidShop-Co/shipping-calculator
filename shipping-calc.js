/**
 * SHIPPING CALCULATOR — LiquidShop
 * Fetches live shipping rates via Shopify's Cart API
 * and displays them on the product page.
 */

(function () {
  'use strict';

  function init() {
    document.querySelectorAll('[id^="shcalc-"]').forEach((widget) => {
      if (!widget.dataset.sectionId) return;

      const submitBtn = widget.querySelector('[data-shcalc-submit]');
      const zipInput = widget.querySelector('[data-shcalc-zip]');
      const countrySelect = widget.querySelector('[data-shcalc-country]');
      const resultsWrap = widget.querySelector('[data-shcalc-results]');
      const loadingEl = widget.querySelector('[data-shcalc-loading]');
      const ratesEl = widget.querySelector('[data-shcalc-rates]');
      const errorEl = widget.querySelector('[data-shcalc-error]');
      const deliveryEl = widget.querySelector('[data-shcalc-delivery]');
      const deliveryText = widget.querySelector('[data-shcalc-delivery-text]');

      if (!submitBtn || !zipInput || !countrySelect) return;

      // Submit on button click or Enter key
      submitBtn.addEventListener('click', () => fetchRates());
      zipInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          fetchRates();
        }
      });

      async function fetchRates() {
        const zip = zipInput.value.trim();
        const country = countrySelect.value;

        if (!zip) {
          zipInput.focus();
          return;
        }

        // Show loading
        resultsWrap.style.display = '';
        loadingEl.style.display = '';
        ratesEl.innerHTML = '';
        errorEl.style.display = 'none';
        if (deliveryEl) deliveryEl.style.display = 'none';

        try {
          const url = `/cart/shipping_rates.json?shipping_address[zip]=${encodeURIComponent(zip)}&shipping_address[country]=${encodeURIComponent(country)}`;

          const res = await fetch(url);

          if (!res.ok) throw new Error('No rates');

          const data = await res.json();
          const rates = data.shipping_rates || [];

          loadingEl.style.display = 'none';

          if (rates.length === 0) {
            errorEl.style.display = '';
            return;
          }

          // Render rates
          ratesEl.innerHTML = rates
            .map((rate) => {
              const price = parseFloat(rate.price);
              const isFree = price === 0;
              return `
                <div class="shcalc__rate">
                  <span class="shcalc__rate-name">${rate.name}</span>
                  <span class="shcalc__rate-price ${isFree ? 'shcalc__rate-price--free' : ''}">
                    ${isFree ? 'FREE' : '$' + price.toFixed(2)}
                  </span>
                </div>
              `;
            })
            .join('');

          // Show estimated delivery (simple heuristic)
          if (deliveryEl && deliveryText) {
            const cheapest = rates[0];
            const daysMin = country === countrySelect.value ? 3 : 7;
            const daysMax = country === countrySelect.value ? 7 : 14;

            const fromDate = new Date();
            fromDate.setDate(fromDate.getDate() + daysMin);
            const toDate = new Date();
            toDate.setDate(toDate.getDate() + daysMax);

            const fmt = (d) =>
              d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            deliveryText.textContent = `Estimated delivery: ${fmt(fromDate)} – ${fmt(toDate)}`;
            deliveryEl.style.display = '';
          }
        } catch (err) {
          loadingEl.style.display = 'none';
          errorEl.style.display = '';
        }
      }
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
