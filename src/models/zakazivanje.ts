"use strict";
import { Model, UUIDV4 } from "sequelize";

export interface ZakazivanjeAtributi {
  id: string;
  datum_zakazivanja: string;
}

export type ZakazivanjeTipovi = {
  id?: string;
  datum_zakazivanja?: string;
  PacijentId?: string;
  SestraId?: string;
  Doktor?: string;
};

module.exports = (sequelize: any, DataTypes: any) => {
  class Zakazivanje
    extends Model<ZakazivanjeAtributi>
    implements ZakazivanjeAtributi
  {
    id!: string;
    datum_zakazivanja!: string;

    static associate(models: any) {
      models.Pacijent.hasOne(Zakazivanje);
      models.Sestra.hasMany(Zakazivanje);
      models.Doktor.hasMany(Zakazivanje);

      Zakazivanje.belongsTo(models.Pacijent);
      Zakazivanje.belongsTo(models.Sestra);
      Zakazivanje.belongsTo(models.Doktor);
    }
  }

  Zakazivanje.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      datum_zakazivanja: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Zakazivanje",
    }
  );
  return Zakazivanje;
};
