import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Controller('modules')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Get(':moduleId/lessons')
  findByModule(
    @Param('moduleId') moduleId: string,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.lessonsService.findByModule(moduleId, user);
  }

  @Roles(UserRole.ADMIN)
  @Post(':moduleId/lessons')
  create(
    @Param('moduleId') moduleId: string,
    @Body() createLessonDto: CreateLessonDto,
  ) {
    return this.lessonsService.create(moduleId, createLessonDto);
  }
}
