import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { OrganizationEntity } from '../modules/organizations/entities/organization.entity.js';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME ?? 'ledgerflow',
  password: process.env.DB_PASSWORD ?? 'local_dev_only_change_me',
  database: process.env.DB_DATABASE ?? 'ledgerflow',
  entities: [OrganizationEntity],
  migrations: [
    process.env.NODE_ENV === 'production'
      ? 'dist/database/migrations/*.js'
      : 'src/database/migrations/*.ts',
  ],
  synchronize: false,
});
