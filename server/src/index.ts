import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-domain.com'] 
    : ['http://localhost:5173', 'http://localhost:3000']
}));
app.use(morgan('combined'));
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'HabitFlow server is running',
    timestamp: new Date().toISOString() 
  });
});

// Habits routes (placeholder for future database integration)
app.get('/api/habits', (req, res) => {
  // This will be connected to Supabase later
  res.json({ 
    habits: [],
    message: 'Habits endpoint ready for database integration' 
  });
});

app.post('/api/habits', (req, res) => {
  // This will be connected to Supabase later
  const habit = req.body;
  res.status(201).json({ 
    success: true,
    habit,
    message: 'Habit creation endpoint ready for database integration' 
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.originalUrl 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 HabitFlow Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});