module.exports = (sequelize, DataTypes) => {
  const LigneDocument = sequelize.define('LigneDocument', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    document_id: { type: DataTypes.INTEGER, allowNull: false },
    produit_id: { type: DataTypes.INTEGER, allowNull: false },
    quantite: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    prix_unitaire: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    remise_ligne: { type: DataTypes.DECIMAL(5,2), allowNull: true, defaultValue: 0 },
    total_ligne_ht: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    taux_tva: { type: DataTypes.DECIMAL(5,2), allowNull: false, defaultValue: 20.0 }
  }, {
    tableName: 'LigneDocument',
    timestamps: false
  });

  LigneDocument.associate = (models) => {
    LigneDocument.belongsTo(models.Produit, { foreignKey: 'produit_id' });
  };

  return LigneDocument;
};
