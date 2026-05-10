import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  teacher: string;

  @IsString()
  category: string;

  @IsString()
  level: string;

  @IsOptional()
  @IsString()
  createdById?: string;
}
