"use strict";
import { Model, UUIDV4 } from "sequelize";

interface DoktorAtributi {
  id: string;
  ime: string;
  prezime: string;
  jmbg: number;
  datum_rodjenja: string;
  broj_telefona: number;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Doktor extends Model<DoktorAtributi> implements DoktorAtributi {
    id!: string;
    ime!: string;
    prezime!: string;
    jmbg!: number;
    datum_rodjenja!: string;
    broj_telefona!: number;

    static associate(models: any) {
      Doktor.belongsToMany(models.Pregled, {
        through: "PregledAtributi",
      });
    }
  }

  Doktor.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      ime: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      prezime: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      jmbg: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      datum_rodjenja: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      broj_telefona: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Doktor",
    }
  );
  return Doktor;
};
