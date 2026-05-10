import {
  ConflictException,
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EnrollmentEntity } from './enrollment.entity';
import { CourseEntity } from '../courses/course.entity';
import { UserRole } from '../common/enums/user-role.enum';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Injectable()
export class StudentCoursesService {
  constructor(
    @InjectRepository(EnrollmentEntity)
    private readonly enrollmentsRepository: Repository<EnrollmentEntity>,
    @InjectRepository(CourseEntity)
    private readonly coursesRepository: Repository<CourseEntity>,
  ) {}

  async enroll(courseId: string, user: JwtPayload) {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    const existingEnrollment = await this.enrollmentsRepository.findOne({
      where: { course: { id: courseId }, user: { id: user.sub } },
      relations: { course: true, user: true },
    });

    if (existingEnrollment) {
      throw new ConflictException('Already enrolled in this course');
    }

    const enrollment = this.enrollmentsRepository.create({
      course,
      user: { id: user.sub } as never,
    });

    return this.enrollmentsRepository.save(enrollment);
  }

  async isUserAllowedForCourse(
    courseId: string,
    user: JwtPayload,
  ): Promise<boolean> {
    if (user.role === UserRole.ADMIN) {
      return true;
    }

    const enrollment = await this.enrollmentsRepository.findOne({
      where: { course: { id: courseId }, user: { id: user.sub } },
      relations: { course: true, user: true },
    });

    return Boolean(enrollment);
  }

  async assertCourseAccess(courseId: string, user: JwtPayload) {
    const isAllowed = await this.isUserAllowedForCourse(courseId, user);

    if (!isAllowed) {
      throw new ForbiddenException(
        'Enroll in this course to access its content',
      );
    }
  }

  async assertModuleAccess(courseId: string, user: JwtPayload) {
    return this.assertCourseAccess(courseId, user);
  }

  async assertLessonAccess(courseId: string, user: JwtPayload) {
    return this.assertCourseAccess(courseId, user);
  }

  async assertAssignmentAccess(courseId: string, user: JwtPayload) {
    return this.assertCourseAccess(courseId, user);
  }

  async findEnrollmentsByUser(userId: string) {
    return this.enrollmentsRepository.find({
      where: { user: { id: userId } },
      relations: { course: true, user: true },
      order: { createdAt: 'DESC' },
    });
  }
}
