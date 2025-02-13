import express from 'express';

//
import { validator } from '../../src/handler/validator';

//
const router = express.Router();

router.post(validator());

export default router;
