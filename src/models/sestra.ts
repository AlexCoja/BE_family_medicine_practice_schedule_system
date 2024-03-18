"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface SestraAtributi {
  id?: string;
  ime: string;
  prezime: string;
  jmbg: string;
  datum_rodjenja: string;
  broj_telefona: string;
  aktivan: boolean;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Sestra extends Model<SestraAtributi> implements SestraAtributi {
    id!: string;
    ime!: string;
    prezime!: string;
    jmbg!: string;
    datum_rodjenja!: string;
    broj_telefona!: string;
    aktivan!: boolean;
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
      aktivan: {
        type: DataTypes.BOOLEAN,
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
