import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({
    unique: true,
    nullable: false,
  })
  name: string;

  @Column({
    nullable: false,
    default: '',
  })
  description: string;

  @Column({
    nullable: false,
  })
  price: number;

  @Column({
    nullable: false,
  })
  basePrice: number;

  @Column({
    nullable: false,
    default: false,
  })
  archived: boolean;

  @Column({
    nullable: false,
    default: false,
  })
  active: boolean;
}
