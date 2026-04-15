module.exports = (sequelize, DataTypes) => {
  const Societe = sequelize.define('Societe', {
    code_societe: { type: DataTypes.STRING(20), primaryKey: true },
    nom_societe: { type: DataTypes.STRING(100), allowNull: false },
    logo: { type: DataTypes.BLOB('long'), allowNull: true }
  }, {
    tableName: 'Societes',
    timestamps: false
  });
  return Societe;
};
