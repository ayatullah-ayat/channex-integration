import { CreateDateColumn, Column, PrimaryGeneratedColumn } from "typeorm";

export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ unique: true }) email: string;
  @Column() passwordHash: string;
  @Column({ default: false }) isVerified: boolean;
  @CreateDateColumn() createdAt: Date;
}