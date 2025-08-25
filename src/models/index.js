const sequelize = require('../config/database');
const User = require('./User');
const Raffle = require('./Raffle');
const Transaction = require('./Transaction');
const Game = require('./Game');
const RefreshToken = require('./RefreshToken');

// Define associations
User.hasMany(Raffle, { foreignKey: 'created_by', as: 'raffles' });
User.hasMany(Transaction, { foreignKey: 'user_id', as: 'transactions' });
User.hasMany(Game, { foreignKey: 'user_id', as: 'games' });
User.hasMany(RefreshToken, { foreignKey: 'user_id', as: 'refreshTokens' });

Raffle.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });
Raffle.hasMany(Transaction, { foreignKey: 'raffle_id', as: 'transactions' });

Transaction.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Transaction.belongsTo(Raffle, { foreignKey: 'raffle_id', as: 'raffle' });

Game.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

RefreshToken.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  sequelize,
  User,
  Raffle,
  Transaction,
  Game,
  RefreshToken
};