import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { signAuthToken } from '../utils/jwt.js';
import { StatusCodes } from 'http-status-codes';

const cookieOpts = (secure: boolean) => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure,
  path: '/'
});

export const signup = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(StatusCodes.CONFLICT).json({ message: 'Email already in use' });

  const user = await User.create({ name, email, password, role });
  const token = signAuthToken(user);

  res
    .status(StatusCodes.CREATED)
    .cookie('token', token, cookieOpts(process.env.COOKIE_SECURE === 'true'))
    .json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid credentials' });
  }
  const token = signAuthToken(user);
  res
    .status(StatusCodes.OK)
    .cookie('token', token, cookieOpts(process.env.COOKIE_SECURE === 'true'))
    .json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
};

export const me = async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id).select('_id name email role');
  res.json({ user });
};

export const logout = async (_req: Request, res: Response) => {
  res.clearCookie('token', { path: '/' }).status(StatusCodes.OK).json({ message: 'Logged out' });
};