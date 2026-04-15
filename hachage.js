const bcrypt = require("bcrypt");

async function generateHash() {
  const password = "123456";
  const hashed = await bcrypt.hash(password, 10);
  console.log(hashed);
}

generateHash();

/*
node 
insert into Utilisateurs(login, mot_de_passe, role, code_societe)
VALUES ('admin1','$2b$10$D6x3mQnhmBe7VZj3zQudvufAigTuHSBP/afaxepfkyXa1KwrBL6uu','admin','S006');
*/
