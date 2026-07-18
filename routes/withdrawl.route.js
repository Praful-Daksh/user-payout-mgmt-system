const express = require('express');
const router = express.Router();

const { processWithdrawal } = require('../Controllers/withdrawal.controller');

/**
 * @swagger
 * /withdrawal:
 *   post:
 *     summary: Withdraw user balance
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               amount:
 *                 type: number
 *     responses:
 *       201:
 *         description: Withdrawal request created successfully
 */
router.post('/', processWithdrawal);

module.exports = router;
