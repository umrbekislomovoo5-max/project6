import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

@Injectable()
export class BootstrapService implements OnModuleInit {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    const adminName = this.configService.get<string>(
      'ADMIN_NAME',
      'System Admin',
    );
    const adminEmail = this.configService.get<string>(
      'ADMIN_EMAIL',
      'admin@course.local',
    );
    const adminPassword = this.configService.get<string>(
      'ADMIN_PASSWORD',
      'Admin123!',
    );

    await this.usersService.createAdminIfMissing(
      adminName,
      adminEmail,
      adminPassword,
    );
  }
}
