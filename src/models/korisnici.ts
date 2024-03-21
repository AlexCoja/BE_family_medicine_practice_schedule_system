"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface KorisniciAtributi {
  id?: string;
  ime?: string;
  prezime?: string;
  email?: string;
  lozinka?: string;
  novaLozinka?: string;
  UlogeId?: string;
  aktivan?: boolean;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Korisnici
    extends Model<KorisniciAtributi>
    implements KorisniciAtributi
  {
    id!: string;
    ime!: string;
    prezime!: string;
    email!: string;
    lozinka!: string;
    aktivan!: boolean;

    static associate(models: any) {
      models.Uloge.hasMany(Korisnici);
      Korisnici.belongsTo(models.Uloge);
    }
  }

  Korisnici.init(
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
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lozinka: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      aktivan: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Korisnici",
    }
  );
  return Korisnici;
};
