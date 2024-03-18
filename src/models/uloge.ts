"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface UlogeAtributi {
  id?: string;
  naziv: string;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Uloge extends Model<UlogeAtributi> implements UlogeAtributi {
    id!: string;
    naziv!: string;
  }

  Uloge.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      naziv: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Uloge",
    }
  );
  return Uloge;
};
