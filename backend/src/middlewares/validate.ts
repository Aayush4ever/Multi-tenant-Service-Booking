import { ZodObject } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';

export const validate =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({ body: req.body });
      next();
    } catch (e: any) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ message: 'Validation error', errors: e.errors });
    }
  };