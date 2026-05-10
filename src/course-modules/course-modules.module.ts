import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseModuleEntity } from './course-module.entity';
import { CourseModulesController } from './course-modules.controller';
import { CourseModulesService } from './course-modules.service';
import { CoursesModule } from '../courses/courses.module';
import { StudentCoursesModule } from '../student-courses/student-courses.module';
import { CourseEntity } from '../courses/course.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CourseModuleEntity, CourseEntity]),
    CoursesModule,
    StudentCoursesModule,
  ],
  controllers: [CourseModulesController],
  providers: [CourseModulesService],
  exports: [CourseModulesService, TypeOrmModule],
})
export class CourseModulesModule {}
