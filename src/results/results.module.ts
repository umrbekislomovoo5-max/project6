import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentSubmissionEntity } from '../assignments/assignment-submission.entity';
import { ResultsController } from './results.controller';
import { ResultsService } from './results.service';

@Module({
  imports: [TypeOrmModule.forFeature([AssignmentSubmissionEntity])],
  controllers: [ResultsController],
  providers: [ResultsService],
})
export class ResultsModule {}
