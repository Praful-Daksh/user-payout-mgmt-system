const express = require('express');
const router = express.Router();

const { createSale, getAllSales, getSalesByStatus, updateSaleStatus, getSaleById, getSalesByUserId } = require('../Controllers/sale.controller');

/**
 * @swagger
 * /sale/create:
 *   post:
 *     summary: Create a new sale
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               brand:
 *                 type: string
 *               earning:
 *                 type: number
 *     responses:
 *       201:
 *         description: Sale created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 userId:
 *                   type: integer
 *                 brand:
 *                   type: string
 *                 earning:
 *                   type: number
 */
router.post('/create', createSale);
/**
 * @swagger
 * /sale/:
 *   get:
 *     summary: Retrieve all sales
 *     responses:
 *       200:
 *         description: A list of sales
 */
router.get('/', getAllSales);

/**
 * @swagger
 * /sale/status/{status}:
 *   get:
 *     summary: Retrieve sales by status
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [PENDING, APPROVED, REJECTED]
 *     responses:
 *       200:
 *         description: A list of sales by status
 */
router.get('/status/:status', getSalesByStatus);

/**
 * @swagger
 * /sale/user/{userId}:
 *   get:
 *     summary: Retrieve sales by user id
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of sales for the specified user
 */
router.get('/user/:userId', getSalesByUserId);

/**
 * @swagger
 * /sale/{id}:
 *   get:
 *     summary: Retrieve a sale by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Sale details
 */
router.get('/:id', getSaleById);

/**
 * @swagger
 * /sale/{id}/status:
 *   patch:
 *     summary: Update sale status
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [PENDING, APPROVED, REJECTED]
 *     responses:
 *       200:
 *         description: Sale status updated successfully
 */
router.patch('/:id/status', updateSaleStatus);

module.exports = router;