'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // First, get the admin user ID
    const [adminUsers] = await queryInterface.sequelize.query(
      "SELECT id FROM \"Users\" WHERE email = 'admin@osortudo.com' LIMIT 1;"
    );
    
    if (adminUsers.length === 0) {
      console.log('Admin user not found, skipping raffle seed');
      return;
    }
    
    const adminId = adminUsers[0].id;
    const now = new Date();
    const futureDate = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000)); // 30 days from now
    
    await queryInterface.bulkInsert('Raffles', [
      {
        id: uuidv4(),
        title: 'iPhone 15 Pro Max Raffle',
        description: 'Win the latest iPhone 15 Pro Max with all accessories included!',
        ticket_price: 10.00,
        total_tickets: 1000,
        sold_tickets: 0,
        start_date: now,
        end_date: futureDate,
        status: 'active',
        created_by: adminId,
        category: 'Electronics',
        prize: 'iPhone 15 Pro Max 256GB + Case + Screen Protector',
        created_at: now,
        updated_at: now
      },
      {
        id: uuidv4(),
        title: '$5000 Cash Prize',
        description: 'Enter to win $5000 in cash! No strings attached.',
        ticket_price: 25.00,
        total_tickets: 500,
        sold_tickets: 0,
        start_date: now,
        end_date: futureDate,
        status: 'active',
        created_by: adminId,
        category: 'Cash',
        prize: '$5000 Cash Prize',
        created_at: now,
        updated_at: now
      },
      {
        id: uuidv4(),
        title: 'Gaming Setup Raffle',
        description: 'Complete gaming setup including PS5, 4K monitor, gaming chair and more!',
        ticket_price: 15.00,
        total_tickets: 750,
        sold_tickets: 0,
        start_date: now,
        end_date: futureDate,
        status: 'draft',
        created_by: adminId,
        category: 'Gaming',
        prize: 'PS5 + 4K Monitor + Gaming Chair + Accessories',
        created_at: now,
        updated_at: now
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Raffles', {
      title: {
        [Sequelize.Op.in]: [
          'iPhone 15 Pro Max Raffle',
          '$5000 Cash Prize',
          'Gaming Setup Raffle'
        ]
      }
    });
  }
};