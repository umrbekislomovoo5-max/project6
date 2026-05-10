import { Body, Controller, Post, Param } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { SubmitAssignmentDto } from './dto/submit-assignment.dto';

@Controller('modules')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Post(':moduleId/assignment')
  submit(
    @Param('moduleId') moduleId: string,
    @CurrentUser() user: JwtPayload,
    @Body() submitAssignmentDto: SubmitAssignmentDto,
  ) {
    return this.assignmentsService.submit(moduleId, user, submitAssignmentDto);
  }
}
