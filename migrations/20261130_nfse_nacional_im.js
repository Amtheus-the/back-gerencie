// NFS-e Nacional: alguns municípios não têm a IM no CNC NFS-e e rejeitam a nota se ela for informada
// ("IM do prestador não deve ser informado..."). Chave por clínica; padrão 1 = envia (como a Mak Tech/SP).
const tenta = async (sequelize, sql, jaFeito) => {
  try { await sequelize.query(sql); } catch (e) { if (!jaFeito.test(e.message)) throw e; }
};
exports.up = async (sequelize) => {
  await tenta(sequelize, 'ALTER TABLE clinicas ADD COLUMN nfse_nacional_envia_im TINYINT(1) NOT NULL DEFAULT 1', /Duplicate column/i);
};
exports.down = async (sequelize) => {
  await tenta(sequelize, 'ALTER TABLE clinicas DROP COLUMN nfse_nacional_envia_im', /check that column\/key exists|Can't DROP/i);
};
