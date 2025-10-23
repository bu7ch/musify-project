// backend/src/server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import apiRoutes from './routes/apiRoutes';
import { errorHandler } from './middleware';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Middleware de sécurité
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes API
app.use('/api', apiRoutes);

// Route 404
app.use('*', (_req: Request, res: Response) => {
  res.status(404).json({ success: false, error: 'Route non trouvée' });
});

// Middleware de gestion des erreurs (doit être en dernier)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[backend] ready on http://localhost:${PORT}/health`);
  console.log(`[backend] API disponible sur http://localhost:${PORT}/api`);
  console.log(`[backend] Auth disponible sur http://localhost:${PORT}/api/auth`);
});