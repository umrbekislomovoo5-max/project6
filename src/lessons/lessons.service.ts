import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LessonEntity } from './lesson.entity';
import { CourseModuleEntity } from '../course-modules/course-module.entity';
import { StudentCoursesService } from '../student-courses/student-courses.service';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { UserRole } from '../common/enums/user-role.enum';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(LessonEntity)
    private readonly lessonsRepository: Repository<LessonEntity>,
    @InjectRepository(CourseModuleEntity)
    private readonly courseModulesRepository: Repository<CourseModuleEntity>,
    private readonly studentCoursesService: StudentCoursesService,
  ) {}

  async findByModule(moduleId: string, user: JwtPayload) {
    const courseModule = await this.courseModulesRepository.findOne({
      where: { id: moduleId },
      relations: { course: true },
    });

    if (!courseModule) {
      throw new NotFoundException('Module not found');
    }

    if (user.role !== UserRole.ADMIN) {
      await this.studentCoursesService.assertCourseAccess(
        courseModule.course.id,
        user,
      );
    }

    return this.lessonsRepository.find({
      where: { module: { id: moduleId } },
      order: { position: 'ASC', createdAt: 'ASC' },
    });
  }

  async create(moduleId: string, createLessonDto: CreateLessonDto) {
    const courseModule = await this.courseModulesRepository.findOne({
      where: { id: moduleId },
    });

    if (!courseModule) {
      throw new NotFoundException('Module not found');
    }

    const lesson = this.lessonsRepository.create({
      title: createLessonDto.title,
      content: createLessonDto.content,
      position: createLessonDto.position ?? 1,
      module: courseModule,
    });

    return this.lessonsRepository.save(lesson);
  }
}
