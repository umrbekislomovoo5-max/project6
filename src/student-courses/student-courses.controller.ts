import { Controller, Get, Param, Post } from '@nestjs/common';
import { StudentCoursesService } from './student-courses.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Controller('student-courses')
export class StudentCoursesController {
  constructor(private readonly studentCoursesService: StudentCoursesService) {}

  @Post(':courseId/enroll')
  enroll(@Param('courseId') courseId: string, @CurrentUser() user: JwtPayload) {
    return this.studentCoursesService.enroll(courseId, user);
  }

  @Get('me')
  myEnrollments(@CurrentUser() user: JwtPayload) {
    return this.studentCoursesService.findEnrollmentsByUser(user.sub);
  }
}
