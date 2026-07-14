/* =========================================================
   PocketWise - Hybrid Currency Conversion Utility
   ========================================================= */

const CurrencyConverter = {
  fallbackRate: 18000, // 1 USD = 18,000 IDR
  cacheKey: 'pocketwise_exchange_rate_data',
  cacheExpiryMs: 3600000, // 1 hour caching

  async getExchangeRateData() {
    const cached = localStorage.getItem(this.cacheKey);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        const age = Date.now() - parsed.timestamp;
        if (age < this.cacheExpiryMs) {
          return parsed;
        }
      } catch (e) {
        // Silent catch and refetch
      }
    }

    // Try fetching from the API
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/IDR');
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      
      if (data && data.rates && data.rates.USD) {
        const usdRate = data.rates.USD;
        const usdToIdr = 1 / usdRate;
        const rateData = {
          status: 'Live',
          rate: usdToIdr,
          timestamp: Date.now()
        };
        localStorage.setItem(this.cacheKey, JSON.stringify(rateData));
        return rateData;
      }
      throw new Error('Invalid API structure');
    } catch (err) {
      // API failed -> offline fallback
      const cachedData = localStorage.getItem(this.cacheKey);
      if (cachedData) {
        try {
          const parsed = JSON.parse(cachedData);
          // If we have cached offline rate, keep using it but label it Offline
          return {
            status: 'Offline',
            rate: parsed.rate,
            timestamp: parsed.timestamp,
            isFallback: false
          };
        } catch (e) {}
      }

      return {
        status: 'Offline',
        rate: this.fallbackRate,
        timestamp: Date.now(),
        isFallback: true
      };
    }
  },

  async convert(amountInIdr, targetCurrency) {
    if (targetCurrency === 'IDR') {
      return Number(amountInIdr);
    }
    const rateData = await this.getExchangeRateData();
    return Number(amountInIdr) / rateData.rate;
  }
};

window.CurrencyConverter = CurrencyConverter;
