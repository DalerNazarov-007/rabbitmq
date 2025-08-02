import { Column, PrimaryGeneratedColumn } from "typeorm";
import { Entity } from "typeorm/decorator/entity/Entity";

@Entity()
export class Product {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column() 
  name: string;

  @Column() 
  price: number;

  @Column() 
  stock: number;
}
