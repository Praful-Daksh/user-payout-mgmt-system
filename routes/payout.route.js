const express = require('express');
const router = express.Router();

const { processAdvancePayout, processApprovedSalePayout, processRejectedSaleAdjustment, getUserPayoutHistory, processFailedPayoutRecovery } = require('../Controllers/payout.controller');

/**
 * @swagger
 * /payout/advance:
 *   post:
 *     summary: Process advance payout
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Advance payout processed successfully
 */
router.post('/advance', processAdvancePayout);

/**
 * @swagger
 * /payout/approved:
 *   post:
 *     summary: Process approved sale payout
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               saleId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Approved sale payout processed successfully
 */
router.post('/approved', processApprovedSalePayout);

/**
 * @swagger
 * /payout/rejected:
 *   post:
 *     summary: Process rejected sale adjustment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               saleId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Rejected sale adjustment processed successfully
 */
router.post('/rejected', processRejectedSaleAdjustment);

/**
 * @swagger
 * /payout/history/{userId}:
 *   get:
 *     summary: Retrieve payout history for a user
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of payout history records
 */
router.get('/history/:userId', getUserPayoutHistory);

/**
 * @swagger
 * /payout/recover:
 *   post:
 *     summary: Recover failed payout amount to user balance
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payoutId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Failed payout recovered successfully
 */
router.post('/recover', processFailedPayoutRecovery);

module.exports = router;