// Modèle Produit
module.exports = (sequelize, DataTypes) => {
  const Produit = sequelize.define('Produit', {
    code_produit: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nom_produit: { type: DataTypes.STRING(100), allowNull: false },
    prix: { type: DataTypes.DECIMAL(9,2), allowNull: true },
    stock: { type: DataTypes.INTEGER, allowNull: true },
    code_societe: { type: DataTypes.STRING(20), allowNull: false },
    disponibilite: { type: DataTypes.STRING(20), allowNull: true }
  }, {
    tableName: 'Produits',
    timestamps: false
  });
  return Produit;
};
