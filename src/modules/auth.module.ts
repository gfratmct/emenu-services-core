import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import config from '../config/common';
import { AuthService } from 'src/services/auth.service';
import { AuthStrategy } from '../strategies/auth.strategy';
import { AuthController } from '../controllers/auth.controller';
import { UsersModule } from '../modules/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Session } from '../entities/session.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Session]),
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: config.secret,
      signOptions: { expiresIn: '14d' }
    })
  ],
  providers: [AuthService, AuthStrategy],
  controllers: [AuthController],
  exports: [AuthService]
})
export class AuthModule {}