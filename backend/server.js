import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import userRouter from './src/routes/userroute.js';
import cycleRouter from './src/routes/cycleRoute.js';
import cron from 'node-cron';
import { updateCycleStatuses } from './src/controllers/cycle/updateCycleStatusController.js';


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// // Routes
// import userRoutes from './routes/userRoutes.js';
app.use('/user', userRouter);
app.use('/cycle', cycleRouter);

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Run every 15 minutes
cron.schedule('*/1 * * * *', async () => {
  console.log('⏰ Running cycle status updater...');
  try {
    await updateCycleStatuses({}, {
      status: () => ({ json: () => { } }) // mock res
    });
  } catch (err) {
    console.error('Cron job error:', err.message);
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
