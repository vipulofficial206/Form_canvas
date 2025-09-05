import express from 'express';
import { submitResponse, getResponsesForForm } from '../controllers/responseController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/:formId', submitResponse); // public submit
router.get('/:formId', authMiddleware, getResponsesForForm); // only owner can view


export default router;
