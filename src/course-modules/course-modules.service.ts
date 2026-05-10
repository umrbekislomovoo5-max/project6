import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseModuleEntity } from './course-module.entity';
import { CourseEntity } from '../courses/course.entity';
import { StudentCoursesService } from '../student-courses/student-courses.service';
import { CreateCourseModuleDto } from './dto/create-course-module.dto';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { UserRole } from '../common/enums/user-role.enum';

@Injectable()
export class CourseModulesService {
  constructor(
    @InjectRepository(CourseModuleEntity)
    private readonly courseModulesRepository: Repository<CourseModuleEntity>,
    @InjectRepository(CourseEntity)
    private readonly coursesRepository: Repository<CourseEntity>,
    private readonly studentCoursesService: StudentCoursesService,
  ) {}

  async findByCourse(courseId: string, user: JwtPayload) {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    if (user.role !== UserRole.ADMIN) {
      await this.studentCoursesService.assertCourseAccess(courseId, user);
    }

    return this.courseModulesRepository.find({
      where: { course: { id: courseId } },
      relations: { lessons: true },
      order: { createdAt: 'ASC' },
    });
  }

  async create(courseId: string, createCourseModuleDto: CreateCourseModuleDto) {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    const courseModule = this.courseModulesRepository.create({
      title: createCourseModuleDto.title,
      description: createCourseModuleDto.description ?? null,
      course,
    });

    return this.courseModulesRepository.save(courseModule);
  }

  async findById(moduleId: string) {
    const courseModule = await this.courseModulesRepository.findOne({
      where: { id: moduleId },
      relations: { course: true, lessons: true },
    });

    if (!courseModule) {
      throw new NotFoundException('Module not found');
    }

    return courseModule;
  }

  async ensureModuleAccess(moduleId: string, user: JwtPayload) {
    const courseModule = await this.findById(moduleId);

    if (user.role === UserRole.ADMIN) {
      return courseModule;
    }

    await this.studentCoursesService.assertCourseAccess(
      courseModule.course.id,
      user,
    );

    return courseModule;
  }
}
