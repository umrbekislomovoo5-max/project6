import { IsOptional, IsString } from 'class-validator';

export class CreateCourseModuleDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}
