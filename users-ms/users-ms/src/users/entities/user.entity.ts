import { Entity, PrimaryGeneratedColumn } from "typeorm";
import { Column } from "typeorm/decorator/columns/Column";

@Entity()
export class User {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column({ unique: true }) 
  email: string;

  @Column() 
  password: string;

  @Column({ default: 'USER' }) 
  role: string;
}
