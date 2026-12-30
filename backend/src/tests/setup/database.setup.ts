import sequelize from "../../config/database.js";

beforeAll(async () => {
  await sequelize.authenticate();

  await sequelize.sync({ force: true });
});
