/* Modeli */
import db from "../models";
import { DijagnozaAtributi } from "../models/dijagnoza";

export const dohvatiListuDijagnoza = async () => {
  const lista: DijagnozaAtributi[] = await db.Dijagnoza.findAll();
  return lista;
};

export const kreirajNovuDijagnozu = async (
  naziv_dijagnoze: DijagnozaAtributi["naziv_dijagnoze"]
) => {
  const dijagnoza = await db.Dijagnoza.create({ naziv_dijagnoze });
  return dijagnoza;
};

export const azurirajIzabranuDijagnozu = async ({
  id,
  naziv_dijagnoze,
}: DijagnozaAtributi) => {
  await db.Dijagnoza.update({ naziv_dijagnoze }, { where: { id } });

  const azuriraniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);

  return azuriraniEntitet;
};

export const izbrisiDijagnozu = async (id: string) => {
  const izbrisaniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);

  await db.Dijagnoza.destroy({ where: { id } });
  return izbrisaniEntitet;
};
