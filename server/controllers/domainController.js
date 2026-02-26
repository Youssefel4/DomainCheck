import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const GODADDY_API_KEY = process.env.GODADDY_API_KEY?.trim();
const GODADDY_API_SECRET = process.env.GODADDY_API_SECRET?.trim();

const PROD_URL = 'https://api.godaddy.com/v1';
const OTE_URL = 'https://api.ote-godaddy.com/v1';

export const checkDomain = async (req, res) => {
    let { domain } = req.body;
    if (!domain) return res.status(400).json({ error: "Domain is required" });

    domain = domain.toLowerCase().trim();
    const hasTLD = domain.includes('.');
    const domainToCheck = hasTLD ? domain : `${domain}.com`;

    if (!GODADDY_API_KEY || !GODADDY_API_SECRET) {
        return res.status(500).json({ error: "API Credentials not configured" });
    }

    const tryCheck = async (baseUrl) => {
        console.log(`Checking ${domainToCheck} on ${baseUrl === PROD_URL ? 'PROD' : 'OTE'}`);
        return axios.get(`${baseUrl}/domains/available?domain=${encodeURIComponent(domainToCheck)}`, {
            headers: {
                'Authorization': `sso-key ${GODADDY_API_KEY}:${GODADDY_API_SECRET}`,
                'Accept': 'application/json'
            }
        });
    };

    try {
        let response;
        try {
            response = await tryCheck(PROD_URL);
        } catch (error) {
            // If production fails, try OTE
            console.warn('Production API failed, attempting OTE fallback...');
            response = await tryCheck(OTE_URL);
        }

        res.json({
            ...response.data,
            domain: domainToCheck,
            originalQuery: domain
        });
    } catch (error) {
        console.error('GoDaddy API Final Failure:', error.response?.data || error.message);

        const status = error.response?.status || 500;
        const data = error.response?.data;

        res.status(status).json({
            error: data?.message || "GoDaddy API error",
            code: data?.code || "UNKNOWN_ERROR",
            domain: domainToCheck
        });
    }
};

export const suggestDomains = async (req, res) => {
    const { domain } = req.body;
    const query = domain.split('.')[0];

    const trySuggest = async (baseUrl) => {
        return axios.get(`${baseUrl}/domains/suggest?query=${encodeURIComponent(query)}&waitMS=1000`, {
            headers: {
                'Authorization': `sso-key ${GODADDY_API_KEY}:${GODADDY_API_SECRET}`,
                'Accept': 'application/json'
            }
        });
    };

    const tryBulkAvailability = async (baseUrl, domains) => {
        return axios.post(`${baseUrl}/domains/available`, domains, {
            headers: {
                'Authorization': `sso-key ${GODADDY_API_KEY}:${GODADDY_API_SECRET}`,
                'Content-Type': 'application/json'
            }
        });
    };

    try {
        let suggestResponse;
        let activeBaseUrl = PROD_URL;

        try {
            suggestResponse = await trySuggest(PROD_URL);
        } catch (e) {
            suggestResponse = await trySuggest(OTE_URL);
            activeBaseUrl = OTE_URL;
        }

        const suggestedDomains = suggestResponse.data.map(item => item.domain);

        if (suggestedDomains.length > 0) {
            // Fetch prices for these suggestions in bulk
            const availabilityResponse = await tryBulkAvailability(activeBaseUrl, suggestedDomains.slice(0, 10));
            // GoDaddy returns { domains: [...] } for bulk check
            res.json(availabilityResponse.data.domains || availabilityResponse.data);
        } else {
            res.json([]);
        }
    } catch (error) {
        console.error('Suggestion Final Failure:', error.response?.data || error.message);
        res.status(500).json({ error: 'Failed to fetch suggestions' });
    }
};
