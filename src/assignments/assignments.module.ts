import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentSubmissionEntity } from './assignment-submission.entity';
import { AssignmentsController } from './assignments.controller';
import { AssignmentsService } from './assignments.service';
import { CourseModuleEntity } from '../course-modules/course-module.entity';
import { StudentCoursesModule } from '../student-courses/student-courses.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AssignmentSubmissionEntity, CourseModuleEntity]),
    StudentCoursesModule,
  ],
  controllers: [AssignmentsController],
  providers: [AssignmentsService],
  exports: [AssignmentsService, TypeOrmModule],
})
export class AssignmentsModule {}
