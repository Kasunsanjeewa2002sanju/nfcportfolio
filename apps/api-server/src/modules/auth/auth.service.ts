import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, IUserDocument } from './user.model';
import { config } from '../../config/env';
import { UserRole, JwtPayload } from '../../types';
import { AppError } from '../../middleware/errorHandler';

export class AuthService {
  async login(email: string, password: string) {
    const user = await User.findOne({ email, isActive: true });

    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
      throw new AppError('Invalid credentials', 401);
    }

    const tokens = this.generateTokens(user);

    return {
      ...tokens,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(refreshToken, config.jwtRefreshSecret) as JwtPayload;

      const user = await User.findById(decoded.id);

      if (!user || !user.isActive) {
        throw new AppError('Invalid refresh token', 401);
      }

      const tokens = this.generateTokens(user);

      return {
        ...tokens,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      };
    } catch (error) {
      throw new AppError('Invalid refresh token', 401);
    }
  }

  async createAdmin(email: string, password: string, name: string, role: UserRole = UserRole.ADMIN) {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new AppError('User already exists', 400);
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      email,
      passwordHash,
      name,
      role,
      isActive: true,
    });

    return {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  private generateTokens(user: IUserDocument) {
    const payload: JwtPayload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role as UserRole,
    };

    const accessToken = jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'],
    });

    const refreshToken = jwt.sign(payload, config.jwtRefreshSecret, {
      expiresIn: config.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'],
    });

    return { accessToken, refreshToken };
  }
}

export const authService = new AuthService();
