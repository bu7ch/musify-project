import { Response } from 'express';

export const ok = <T>(res: Response, data: T) =>
  res.json({ success: true, data });

export const fail = (res: Response, code: number, message: string) =>
  res.status(code).json({ success: false, error: message });