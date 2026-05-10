import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseEntity } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(CourseEntity)
    private readonly coursesRepository: Repository<CourseEntity>,
    private readonly usersService: UsersService,
  ) {}

  findAll() {
    return this.coursesRepository.find({
      order: { createdAt: 'DESC' },
      relations: { createdBy: true },
    });
  }

  async findById(courseId: string) {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId },
      relations: { createdBy: true },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return course;
  }

  async create(createCourseDto: CreateCourseDto, createdById?: string) {
    const createdBy = createdById
      ? await this.usersService.findById(createdById)
      : null;
    const course = this.coursesRepository.create({
      name: createCourseDto.name,
      description: createCourseDto.description,
      price: createCourseDto.price,
      teacher: createCourseDto.teacher,
      category: createCourseDto.category,
      level: createCourseDto.level,
      createdBy,
    });

    return this.coursesRepository.save(course);
  }

  async update(courseId: string, updateCourseDto: UpdateCourseDto) {
    const course = await this.findById(courseId);
    Object.assign(course, updateCourseDto);
    return this.coursesRepository.save(course);
  }

  async remove(courseId: string) {
    const result = await this.coursesRepository.delete(courseId);

    if (!result.affected) {
      throw new NotFoundException('Course not found');
    }

    return { deleted: true };
  }
}
