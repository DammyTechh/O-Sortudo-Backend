const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Game = sequelize.define('Game', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  },
  gameType: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'game_type'
  },
  betAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'bet_amount'
  },
  winAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
    field: 'win_amount'
  },
  status: {
    type: DataTypes.ENUM('playing', 'won', 'lost', 'cancelled'),
    defaultValue: 'playing'
  },
  gameData: {
    type: DataTypes.JSON,
    allowNull: true,
    field: 'game_data'
  },
  startedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'started_at'
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'completed_at'
  }
});

module.exports = Game;