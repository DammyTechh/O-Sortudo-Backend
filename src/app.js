require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const { helmetConfig, limiter } = require('./middleware/security');


const authRoutes = require('./routes/auth');
const raffleRoutes = require('./routes/raffles');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmetConfig);
app.use(limiter);

app.use(cors({
  origin: process.env.NODE_ENV === 'development' 
    ? ['http://localhost:3000', 'http://localhost:5173'] 
    : process.env.ALLOWED_ORIGINS?.split(',') || [],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0'
  });
});


app.use('/api/auth', authRoutes);
app.use('/api/raffles', raffleRoutes);
app.use('/api/admin', adminRoutes);

app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found' 
  });
});


app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  

  const message = process.env.NODE_ENV === 'development' 
    ? error.message 
    : 'Something went wrong';
  
  res.status(500).json({
    success: false,
    error: message
  });
});


async function startServer() {
  try {
   
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    
    
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      console.log('✅ Database models synchronized.');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
}


process.on('SIGINT', async () => {
  console.log('\n🔄 Gracefully shutting down...');
  await sequelize.close();
  console.log('✅ Database connection closed.');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🔄 Gracefully shutting down...');
  await sequelize.close();
  console.log('✅ Database connection closed.');
  process.exit(0);
});


process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

startServer();

module.exports = app;