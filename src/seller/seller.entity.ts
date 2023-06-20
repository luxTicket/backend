import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Seller {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({
    unique: true,
  })
  name: string;

  @Column({
    unique: true,
  })
  sellerCode: string;

  @Column({
    unique: true,
    nullable: false
  })
  privateCode: string;

  @Column({
    default: false,
  })
  archived: boolean;

  @Column({
    default: false,
  })
  active: boolean;
}
