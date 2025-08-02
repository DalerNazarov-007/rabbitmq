import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  productId: number;

  @Column()
  amount: number;

  @Column({ default: 'PENDING' })
  status: 'PENDING' | 'PAID' | 'FAILED';
}
