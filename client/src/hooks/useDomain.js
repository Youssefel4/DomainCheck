import { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/domain';

export const useDomain = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null);
    const [suggestions, setSuggestions] = useState([]);

    const checkAvailability = async (domain) => {
        setLoading(true);
        setError(null);
        setResult(null);
        setSuggestions([]);

        try {
            const resp = await axios.post(`${API_BASE_URL}/check`, { domain });
            setResult(resp.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to check domain');
        } finally {
            // Always fetch suggestions, even if original domain is taken/error
            fetchSuggestions(domain);
            setLoading(false);
        }
    };

    const fetchSuggestions = async (domain) => {
        try {
            const resp = await axios.post(`${API_BASE_URL}/suggest`, { domain });
            setSuggestions(resp.data);
        } catch (err) {
            console.error('Failed to fetch suggestions:', err);
        }
    };

    return {
        loading,
        error,
        result,
        suggestions,
        checkAvailability
    };
};
