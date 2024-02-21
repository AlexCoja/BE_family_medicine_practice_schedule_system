import { config as dotenvConfig } from "dotenv";

dotenvConfig();

interface Config {
  [key: string]: {
    username: string | undefined;
    password: string | null | undefined;
    database: string | undefined;
    host: string;
    dialect: string;
    use_env_variable?: string;
  };
}

export const config: Config = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: "127.0.0.1",
    dialect: "mysql",
  },
  test: {
    username: "root",
    password: null,
    database: "database_test",
    host: "127.0.0.1",
    dialect: "mysql",
  },
  production: {
    username: "root",
    password: null,
    database: "database_production",
    host: "127.0.0.1",
    dialect: "mysql",
  },
};
