import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createForm, getMyForms, getFormById, updateForm, toggleResponses } from '../controllers/formController.js';

const router = express.Router();
router.post('/', authMiddleware, createForm);
router.get('/', authMiddleware, getMyForms);
router.get('/:id', getFormById); // public access to form
router.put('/:id', authMiddleware, updateForm);
router.patch('/:id/toggle', authMiddleware, toggleResponses);


export default router;
