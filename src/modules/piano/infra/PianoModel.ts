import { Model } from 'sequelize';
import { Column, Table } from 'sequelize-typescript';

export type PianoModelAttributes = {
  id?: number;
  name: string;
  brand: string;
  price: number;
};

@Table
export class PianoModel extends Model<PianoModelAttributes> {
  @Column({ primaryKey: true, autoIncrement: true })
  private id?: number;
  @Column({ allowNull: false, type: 'varchar(255)' })
  private name: string;
  @Column({ allowNull: false, type: 'varchar(255)' })
  private brand: string;
  @Column({ allowNull: false, type: 'decimal(10,2)' })
  private price: number;

  // Leave instance construction to Sequelize. Custom constructors
  // may make the class constructor signature incompatible with
  // Sequelize's `ModelStatic` typing (new () => Model).
  // Instances are created by Sequelize internally when calling
  // `create`, `build` or when hydrating results from queries.

  getId(): number | undefined {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getBrand(): string {
    return this.brand;
  }

  getPrice(): number {
    return this.price;
  }
}
