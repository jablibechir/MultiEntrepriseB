module.exports = (sequelize, DataTypes) => {
  const Client = sequelize.define('Client', {
    code_client: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nom: { type: DataTypes.STRING(200), allowNull: false },
    email: { type: DataTypes.STRING(200), allowNull: true },
    tel: { type: DataTypes.STRING(20), allowNull: true }, 
    adresse: { type: DataTypes.STRING(510), allowNull: true },
    code_societe: { type: DataTypes.STRING(20), allowNull: false }
  }, {
    tableName: 'Clients',
    timestamps: false
  });

  Client.associate = (models) => {
    Client.hasMany(models.Document, { foreignKey: 'code_client' });
  };

  return Client;
};
