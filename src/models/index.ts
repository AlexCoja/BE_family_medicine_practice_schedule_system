import fs from "fs/promises";
import path from "path";
import { Sequelize } from "sequelize";
import { config as rawConfig } from "../config/config";
import { fileURLToPath } from "url";

const __dirname = path.dirname(new URL(import.meta.url).pathname);

const __filename = fileURLToPath(import.meta.url);
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const configObject = rawConfig[env];
const db: any = {};

let sequelize: any;
if (configObject.use_env_variable) {
  sequelize = new Sequelize(
    process.env[configObject.use_env_variable]!,
    //@ts-ignore
    configObject
  );
} else {
  sequelize = new Sequelize(
    configObject.database!,
    configObject.username!,
    configObject.password!,
    //@ts-ignore
    configObject
  );
}

(async () => {
  try {
    const files = await fs.readdir(__dirname);
    for (const file of files) {
      if (
        file.indexOf(".") !== 0 &&
        file !== basename &&
        file.slice(-3) === ".ts" &&
        file.indexOf(".test.ts") === -1
      ) {
        const filePath = path.join(__dirname, file);
        const { default: model } = await import(filePath);
        //@ts-ignore
        db[model.name] = model(sequelize, Sequelize.DataTypes);
      }
    }
  } catch (error) {
    console.error("Error reading directory:", error);
  }

  Object.keys(db).forEach((modelName: string) => {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
  });
})();

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
