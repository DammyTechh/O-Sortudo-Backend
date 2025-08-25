const { User, Raffle, Transaction, Game } = require('../models');
const { Op } = require('sequelize');

class AdminController {
  async getDashboardStats(req, res) {
    try {
      const [userCount, raffleCount, transactionSum, activeRaffles] = await Promise.all([
        User.count(),
        Raffle.count(),
        Transaction.sum('amount', { where: { status: 'completed' } }),
        Raffle.count({ where: { status: 'active' } })
      ]);

      const recentUsers = await User.findAll({
        limit: 5,
        order: [['createdAt', 'DESC']],
        attributes: ['id', 'firstName', 'lastName', 'email', 'createdAt', 'status']
      });

      const recentTransactions = await Transaction.findAll({
        limit: 10,
        order: [['createdAt', 'DESC']],
        include: [{
          model: User,
          as: 'user',
          attributes: ['firstName', 'lastName']
        }]
      });

      res.status(200).json({
        success: true,
        stats: {
          totalUsers: userCount,
          totalRaffles: raffleCount,
          totalRevenue: transactionSum || 0,
          activeRaffles
        },
        recentUsers,
        recentTransactions
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getAllUsers(req, res) {
    try {
      const { page = 1, limit = 20, search, status } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      if (status) where.status = status;
      if (search) {
        where[Op.or] = [
          { firstName: { [Op.iLike]: `%${search}%` } },
          { lastName: { [Op.iLike]: `%${search}%` } },
          { email: { [Op.iLike]: `%${search}%` } }
        ];
      }

      const { rows: users, count } = await User.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']],
        attributes: { exclude: ['password', 'emailVerificationToken', 'passwordResetToken'] }
      });

      res.status(200).json({
        success: true,
        users,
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

  async updateUserStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, role } = req.body;

      const user = await User.findByPk(id);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      const updateData = {};
      if (status) updateData.status = status;
      if (role) updateData.role = role;

      await user.update(updateData);

      res.status(200).json({
        success: true,
        user: user.toJSON(),
        message: 'User updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getAllTransactions(req, res) {
    try {
      const { page = 1, limit = 20, type, status } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      if (type) where.type = type;
      if (status) where.status = status;

      const { rows: transactions, count } = await Transaction.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']],
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['firstName', 'lastName', 'email']
          },
          {
            model: Raffle,
            as: 'raffle',
            attributes: ['title']
          }
        ]
      });

      res.status(200).json({
        success: true,
        transactions,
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
}

module.exports = new AdminController();