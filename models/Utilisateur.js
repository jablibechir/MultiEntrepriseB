module.exports = (sequelize, DataTypes) => {
  const Utilisateur = sequelize.define('Utilisateur', {
    code_utilisateur: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    login: { type: DataTypes.STRING(50), unique: true, allowNull: false },
    mot_de_passe: { type: DataTypes.STRING(255), allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'utilisateur'), allowNull: false },
    code_societe: { type: DataTypes.STRING(20), allowNull: false }
  }, {
    tableName: 'Utilisateurs',
    timestamps: false
  });
  return Utilisateur;
};
