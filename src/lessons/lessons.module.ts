import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonEntity } from './lesson.entity';
import { LessonsController } from './lessons.controller';
import { LessonsService } from './lessons.service';
import { CourseModuleEntity } from '../course-modules/course-module.entity';
import { StudentCoursesModule } from '../student-courses/student-courses.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([LessonEntity, CourseModuleEntity]),
    StudentCoursesModule,
  ],
  controllers: [LessonsController],
  providers: [LessonsService],
  exports: [LessonsService, TypeOrmModule],
})
export class LessonsModule {}
