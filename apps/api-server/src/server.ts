import app from './app';
import { config } from './config/env';
import { connectDB } from './config/db';
import { logger } from './utils/logger';
import { authService } from './modules/auth/auth.service';
import { UserRole } from './types';

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Create default super admin if not exists
    try {
      await authService.createAdmin(
        'admin@nfc.com',
        'admin123',
        'Super Admin',
        UserRole.SUPER_ADMIN
      );
      logger.info('Default super admin created: admin@nfc.com / admin123');
    } catch (error) {
      // Admin already exists, that's fine
    }

    // Start server
    app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
      logger.info(`API Base URL: http://localhost:${config.port}/api/v1`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
