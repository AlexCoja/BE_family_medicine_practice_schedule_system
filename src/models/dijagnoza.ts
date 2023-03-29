"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface DijagnozaAtributi {
  id: string;
  naziv_dijagnoze: string;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Dijagnoza
    extends Model<DijagnozaAtributi>
    implements DijagnozaAtributi
  {
    id!: string;
    naziv_dijagnoze!: string;

    static associate(models: any) {
      Dijagnoza.belongsTo(models.Pregled);
    }
  }

  Dijagnoza.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      naziv_dijagnoze: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Dijagnoza",
    }
  );
  return Dijagnoza;
};
