import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { CourseModuleEntity } from '../course-modules/course-module.entity';

@Entity('courses')
export class CourseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'double precision' })
  price: number;

  @Column({ type: 'varchar', length: 120 })
  teacher: string;

  @Column({ type: 'varchar', length: 120 })
  category: string;

  @Column({ type: 'varchar', length: 50 })
  level: string;

  @ManyToOne(() => UserEntity, {
    eager: false,
    nullable: true,
    onDelete: 'SET NULL',
  })
  createdBy: UserEntity | null;

  @OneToMany(() => CourseModuleEntity, (courseModule) => courseModule.course)
  modules: CourseModuleEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
