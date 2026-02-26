import express from 'express';
import { checkDomain, suggestDomains } from '../controllers/domainController.js';
import { validateDomain } from '../middleware/validateDomain.js';

const router = express.Router();

/**
 * @route   POST /api/domain/check
 * @desc    Check domain availability
 * @access  Public
 */
router.post('/check', validateDomain, checkDomain);

/**
 * @route   POST /api/domain/suggest
 * @desc    Get domain suggestions
 * @access  Public
 */
router.post('/suggest', validateDomain, suggestDomains);

export default router;
