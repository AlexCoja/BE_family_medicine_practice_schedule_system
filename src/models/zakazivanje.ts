"use strict";
import { Model, UUIDV4 } from "sequelize";

interface ZakazivanjeAtributi {
  id: string;
  id_Pacijenta: string;
  id_Sestre: string;
  datum_zakazivanja: string;
}

module.exports = (sequelize: any, DataTypes: any) => {
  class Zakazivanje
    extends Model<ZakazivanjeAtributi>
    implements ZakazivanjeAtributi
  {
    id!: string;
    id_Pacijenta!: string;
    id_Sestre!: string;
    datum_zakazivanja!: string;

    static associate(models: any) {
      Zakazivanje.belongsToMany(models.Pacijent, {
        through: "PacijentAtributi",
      });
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
      id_Pacijenta: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      id_Sestre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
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
