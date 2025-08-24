import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { IUser } from '../models/User.js';

export type JwtPayload = { sub: string; role: 'customer' | 'provider' };

export function signAuthToken(user: IUser) {
  const payload: JwtPayload = { sub: user._id.toString(), role: user.role };
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
}

export function verifyAuthToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
}