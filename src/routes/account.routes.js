const express = require('express');
const authMiddlewares = require('../middleware/auth.middleware');
const accountController = require('../controllers/account.controller');


const router = express.Router();


/**
 * POST api/accounts/
 * - Protected Route
 */

router.post("/",authMiddlewares.authMiddleware,accountController.createAccount)

/**
 * - GET /api/accounts/
 * - Get all accounts of the authenticated user
 * Protected Route
 */
router.get("/",authMiddlewares.authMiddleware,accountController.getUserAccountController)

/**
 * - GET /api/accounts/balance/:accountId
 * - Get account details by account ID
 * Protected Route
 */

router.get("/balance/:accountId",authMiddlewares.authMiddleware,accountController.getAccountBalanceController)


module.exports = router;