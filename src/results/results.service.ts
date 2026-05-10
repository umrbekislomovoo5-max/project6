import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssignmentSubmissionEntity } from '../assignments/assignment-submission.entity';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Injectable()
export class ResultsService {
  constructor(
    @InjectRepository(AssignmentSubmissionEntity)
    private readonly submissionsRepository: Repository<AssignmentSubmissionEntity>,
  ) {}

  async findMyResults(user: JwtPayload) {
    const submissions = await this.submissionsRepository.find({
      where: { user: { id: user.sub } },
      relations: { module: { course: true }, user: true },
      order: { createdAt: 'DESC' },
    });

    return submissions.map((submission) => ({
      id: submission.id,
      score: submission.score,
      status: submission.status,
      feedback: submission.feedback,
      answer: submission.answer,
      submittedAt: submission.createdAt,
      module: {
        id: submission.module.id,
        title: submission.module.title,
      },
      course: {
        id: submission.module.course.id,
        name: submission.module.course.name,
      },
    }));
  }
}
