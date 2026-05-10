import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssignmentSubmissionEntity } from './assignment-submission.entity';
import { CourseModuleEntity } from '../course-modules/course-module.entity';
import { StudentCoursesService } from '../student-courses/student-courses.service';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { UserRole } from '../common/enums/user-role.enum';
import { SubmitAssignmentDto } from './dto/submit-assignment.dto';
import { AssignmentStatus } from '../common/enums/assignment-status.enum';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(AssignmentSubmissionEntity)
    private readonly submissionsRepository: Repository<AssignmentSubmissionEntity>,
    @InjectRepository(CourseModuleEntity)
    private readonly courseModulesRepository: Repository<CourseModuleEntity>,
    private readonly studentCoursesService: StudentCoursesService,
  ) {}

  async submit(
    moduleId: string,
    user: JwtPayload,
    submitAssignmentDto: SubmitAssignmentDto,
  ) {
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

    const score = submitAssignmentDto.answer.trim().length > 0 ? 100 : 0;
    const submission = this.submissionsRepository.create({
      user: { id: user.sub } as never,
      module: courseModule,
      answer: submitAssignmentDto.answer,
      score,
      status: AssignmentStatus.GRADED,
      feedback:
        score === 100
          ? 'Assignment submitted successfully'
          : 'Submission is empty',
    });

    return this.submissionsRepository.save(submission);
  }
}
