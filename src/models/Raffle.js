const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Raffle = sequelize.define('Raffle', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  ticketPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'ticket_price'
  },
  totalTickets: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'total_tickets'
  },
  soldTickets: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'sold_tickets'
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'start_date'
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'end_date'
  },
  drawDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'draw_date'
  },
  status: {
    type: DataTypes.ENUM('draft', 'active', 'completed', 'cancelled'),
    defaultValue: 'draft'
  },
  winnerId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'winner_id'
  },
  winningTicketNumber: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'winning_ticket_number'
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'created_by'
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true
  },
  prize: {
    type: DataTypes.TEXT,
    allowNull: true
  }
});

module.exports = Raffle;