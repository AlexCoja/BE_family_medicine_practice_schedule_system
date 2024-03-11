"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface PregledAtributi {
  id: string;
}

export type PregledTipovi = {
  id?: string;
  PacijentId?: string;
  DoktorId?: string;
  DijagnozaId?: string;
};

module.exports = (sequelize: any, DataTypes: any) => {
  class Pregled extends Model<PregledAtributi> implements PregledAtributi {
    id!: string;

    static associate(models: any) {
      models.Pacijent.hasMany(Pregled);
      models.Doktor.hasMany(Pregled);
      models.Dijagnoza.hasOne(Pregled);

      Pregled.belongsTo(models.Pacijent);
      Pregled.belongsTo(models.Doktor);
      Pregled.belongsTo(models.Dijagnoza);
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
    },
    {
      sequelize,
      modelName: "Pregled",
    }
  );
  return Pregled;
};
