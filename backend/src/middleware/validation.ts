import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';
import { createError } from './errorHandler';

/**
 * Schémas de validation pour les playlists
 */
export const playlistSchemas = {
  create: z.object({
    title: z.string().min(1, 'Le titre est requis').max(100, 'Le titre ne peut pas dépasser 100 caractères'),
    description: z.string().max(500, 'La description ne peut pas dépasser 500 caractères').optional(),
    coverUrl: z.string().url('URL de couverture invalide').optional(),
    songs: z.array(z.string()).default([])
  }),

  update: z.object({
    title: z.string().min(1).max(100).optional(),
    description: z.string().max(500).optional(),
    coverUrl: z.string().url().optional(),
    songs: z.array(z.string()).optional()
  }),

  query: z.object({
    page: z.string().regex(/^\d+$/).transform(Number).default(() => 1),
    limit: z.string().regex(/^\d+$/).transform(Number).default(() => 20),
    search: z.string().optional()
  })
};

/**
 * Schémas de validation pour l'authentification
 */
export const authSchemas = {
  login: z.object({
    email: z.string().email('Email invalide'),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères')
  }),

  register: z.object({
    email: z.string().email('Email invalide'),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
    username: z.string().min(2, 'Le nom d\'utilisateur doit contenir au moins 2 caractères')
  })
};

/**
 * Middleware de validation générique
 */
export const validate = (schema: ZodSchema, property: 'body' | 'query' | 'params' = 'body') => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const data = req[property];
      const validatedData = schema.parse(data);
      req[property] = validatedData;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.issues.map((err: any) => `${err.path.join('.')}: ${err.message}`).join(', ');
        next(createError(`Validation échouée: ${errorMessage}`, 400));
      } else {
        next(createError('Erreur de validation', 400));
      }
    }
  };
};
