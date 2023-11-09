/* Modeli */
import db from "../models";
import { DijagnozaAtributi } from "../models/dijagnoza";

export const dohvatiListuDijagnoza = async () => {
  const lista: DijagnozaAtributi[] = await db.Dijagnoza.findAll();
  return lista;
};

export const kreirajNovuDijagnozu = async (naziv_dijagnoze: string) => {
  const dijagnoza = await db.Dijagnoza.create({ naziv_dijagnoze });
  return dijagnoza;
};

export const azurirajIzabranuDijagnozu = async (id: any) => {
  await db.Dijagnoza.update({ where: { id } });

  const azuriraniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);
  return azuriraniEntitet;
};

export const izbrisiDijagnozu = async (id: any) => {
  const izbrisaniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);

  await db.Dijagnoza.destroy({ where: { id } });
  return izbrisaniEntitet;
};
