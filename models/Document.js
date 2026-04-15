module.exports = (sequelize, DataTypes) => {
  const Document = sequelize.define('Document', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    type_document: { 
      type: DataTypes.ENUM('FACTURE', 'DEVIS', 'BON_LIVRAISON', 'AVOIR', 'COMMANDE'), 
      allowNull: false 
    },
    date_creation: { type: DataTypes.DATE, allowNull: true },
    montant_total: { type: DataTypes.DECIMAL(9,1), allowNull: true },
    code_client: { type: DataTypes.INTEGER, allowNull: true },
    code_societe: { type: DataTypes.STRING(20), allowNull: false }
  }, {
    tableName: 'Documents',
    timestamps: false
  });

  Document.associate = (models) => {
    Document.belongsTo(models.Client, { foreignKey: 'code_client' });
    Document.hasMany(models.LigneDocument, { foreignKey: 'document_id' });
  };

  return Document;
};
