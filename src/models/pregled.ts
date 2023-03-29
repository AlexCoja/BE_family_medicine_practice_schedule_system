"use strict";
import { Model, UUIDV4 } from "sequelize";

interface PregledAtributi {
  id: string;
  id_Pacijenta: string;
  id_Doktora: string;
  id_Dijagnoze: string;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Pregled extends Model<PregledAtributi> implements PregledAtributi {
    id!: string;
    id_Pacijenta!: string;
    id_Doktora!: string;
    id_Dijagnoze!: string;

    static associate(models: any) {
      Pregled.belongsToMany(models.Pacijent, {
        through: "PacijentAtributi",
      });
      Pregled.belongsToMany(models.Doktor, {
        through: "DoktorAtributi",
      });
      Pregled.belongsToMany(models.Dijagnoza, {
        through: "DijagnozaAtributi",
      });
    }
  }

  Pregled.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      id_Pacijenta: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      id_Doktora: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      id_Dijagnoze: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      sequelize,
      modelName: "Pregled",
    }
  );
  return Pregled;
};
