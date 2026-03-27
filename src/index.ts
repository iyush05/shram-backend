import express from 'express';
import cors from 'cors';
import workerRoutes from './modules/worker/worker.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.send('Server is healthy!');
});

app.use("/api/workers", workerRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});