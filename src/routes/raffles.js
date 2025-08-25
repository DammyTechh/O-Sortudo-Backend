const express = require('express');
const raffleController = require('../controllers/raffleController');
const { authenticateToken, requireRole, requireEmailVerification } = require('../middleware/auth');
const { raffleValidation } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', raffleController.getAllRaffles);
router.get('/:id', raffleController.getRaffleById);

// Protected routes
router.post('/', 
  authenticateToken, 
  requireEmailVerification,
  requireRole(['admin', 'moderator']), 
  raffleValidation, 
  raffleController.createRaffle
);

router.put('/:id', 
  authenticateToken, 
  requireEmailVerification,
  raffleValidation, 
  raffleController.updateRaffle
);

router.delete('/:id', 
  authenticateToken, 
  requireEmailVerification,
  raffleController.deleteRaffle
);

module.exports = router;