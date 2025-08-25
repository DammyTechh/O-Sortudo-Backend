const { Raffle, User } = require('../models');
const { Op } = require('sequelize');

class RaffleController {
  async createRaffle(req, res) {
    try {
      const raffleData = {
        ...req.body,
        createdBy: req.user.id
      };

      const raffle = await Raffle.create(raffleData);
      
      res.status(201).json({
        success: true,
        raffle,
        message: 'Raffle created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getAllRaffles(req, res) {
    try {
      const { page = 1, limit = 10, status, category } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      if (status) where.status = status;
      if (category) where.category = category;

      const { rows: raffles, count } = await Raffle.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']],
        include: [{
          model: User,
          as: 'creator',
          attributes: ['id', 'firstName', 'lastName']
        }]
      });

      res.status(200).json({
        success: true,
        raffles,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getRaffleById(req, res) {
    try {
      const { id } = req.params;
      
      const raffle = await Raffle.findByPk(id, {
        include: [{
          model: User,
          as: 'creator',
          attributes: ['id', 'firstName', 'lastName']
        }]
      });

      if (!raffle) {
        return res.status(404).json({
          success: false,
          error: 'Raffle not found'
        });
      }

      res.status(200).json({
        success: true,
        raffle
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateRaffle(req, res) {
    try {
      const { id } = req.params;
      const raffle = await Raffle.findByPk(id);

      if (!raffle) {
        return res.status(404).json({
          success: false,
          error: 'Raffle not found'
        });
      }

      // Check if user is creator or admin
      if (raffle.createdBy !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          error: 'Permission denied'
        });
      }

      const updatedRaffle = await raffle.update(req.body);
      
      res.status(200).json({
        success: true,
        raffle: updatedRaffle,
        message: 'Raffle updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteRaffle(req, res) {
    try {
      const { id } = req.params;
      const raffle = await Raffle.findByPk(id);

      if (!raffle) {
        return res.status(404).json({
          success: false,
          error: 'Raffle not found'
        });
      }

      // Check if user is creator or admin
      if (raffle.createdBy !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          error: 'Permission denied'
        });
      }

      await raffle.destroy();
      
      res.status(200).json({
        success: true,
        message: 'Raffle deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new RaffleController();