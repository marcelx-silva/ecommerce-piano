import { Dialect } from 'sequelize';

type SequelizeModuleOptions = {
  dialect: Dialect;
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  models: any[];
};

export const sequelizeMariaDBModuleOptions: SequelizeModuleOptions = {
  dialect: 'mariadb',
  host: process.env.DB_HOST || 'localhost',
  port: 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'ecommerce_piano',
  models: [],
};
