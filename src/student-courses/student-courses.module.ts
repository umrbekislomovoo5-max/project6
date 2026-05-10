import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnrollmentEntity } from './enrollment.entity';
import { StudentCoursesController } from './student-courses.controller';
import { StudentCoursesService } from './student-courses.service';
import { CourseEntity } from '../courses/course.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EnrollmentEntity, CourseEntity])],
  controllers: [StudentCoursesController],
  providers: [StudentCoursesService],
  exports: [StudentCoursesService, TypeOrmModule],
})
export class StudentCoursesModule {}
