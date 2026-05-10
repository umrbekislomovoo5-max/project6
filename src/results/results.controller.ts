import { Controller, Get } from '@nestjs/common';
import { ResultsService } from './results.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Controller()
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Get('results')
  findMyResults(@CurrentUser() user: JwtPayload) {
    return this.resultsService.findMyResults(user);
  }
}
