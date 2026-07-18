const express = require('express');
const router = express.Router();

const { getAllUsers, createUser } = require('../Controllers/user.controller');

/**
 * @swagger
 * /users/:
 *   get:
 *     summary: Retrieve a list of all users
 *     responses:
 *       200:
 *         description: A list of users
 */
router.get('/', getAllUsers);


/**
 * @swagger
 * /users/new:
 *   post:
 *     summary: Create a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 */
router.post('/new', createUser);

module.exports = router;