import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CourseModulesService } from './course-modules.service';
import { CreateCourseModuleDto } from './dto/create-course-module.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Controller()
export class CourseModulesController {
  constructor(private readonly courseModulesService: CourseModulesService) {}

  @Get('courses/:courseId/modules')
  findByCourse(
    @Param('courseId') courseId: string,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.courseModulesService.findByCourse(courseId, user);
  }

  @Roles(UserRole.ADMIN)
  @Post('courses/:courseId/modules')
  create(
    @Param('courseId') courseId: string,
    @Body() createCourseModuleDto: CreateCourseModuleDto,
  ) {
    return this.courseModulesService.create(courseId, createCourseModuleDto);
  }
}
