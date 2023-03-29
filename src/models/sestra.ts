"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface SestraAtributi {
  id: string;
  ime: string;
  prezime: string;
  jmbg: number;
  datum_rodjenja: string;
  broj_telefona: string;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Sestra extends Model<SestraAtributi> implements SestraAtributi {
    id!: string;
    ime!: string;
    prezime!: string;
    jmbg!: number;
    datum_rodjenja!: string;
    broj_telefona!: string;

    static associate(models: any) {
      Sestra.belongsToMany(models.Zakazivanje, {
        through: "ZakazivanjeAtributi",
      });
    }
  }

  Sestra.init(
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
      modelName: "Sestra",
    }
  );
  return Sestra;
};
