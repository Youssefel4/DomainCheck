/**
 * Middleware to validate domain name format
 */
export const validateDomain = (req, res, next) => {
    const { domain } = req.body;

    if (!domain) {
        return res.status(400).json({ error: "Domain name is required" });
    }

    console.log('Validating domain:', domain);

    // Loosened regex to allow simple names (validation happens at API level too)
    const domainRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;

    if (!domainRegex.test(domain)) {
        console.log('Validation failed for:', domain);
        return res.status(400).json({ error: "Invalid domain format" });
    }

    next();
};
