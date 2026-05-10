import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateLessonDto {
  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  position?: number;
}
