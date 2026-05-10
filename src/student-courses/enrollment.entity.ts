import {
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { CourseEntity } from '../courses/course.entity';

@Entity('enrollments')
@Unique('uq_enrollment_user_course', ['user', 'course'])
export class EnrollmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  user: UserEntity;

  @ManyToOne(() => CourseEntity, { onDelete: 'CASCADE' })
  course: CourseEntity;

  @CreateDateColumn()
  createdAt: Date;
}
