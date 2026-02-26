/**
 * Format domain price
 */
export const formatPrice = (price, currency = 'USD') => {
    if (!price) return 'Contact for price';

    // GoDaddy price is usually in 'micro-units' (e.g., 12000000 = 12.00)
    const amount = price / 1000000;

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

/**
 * Clean domain name for display
 */
export const cleanDomain = (domain) => {
    return domain.toLowerCase().trim();
};
