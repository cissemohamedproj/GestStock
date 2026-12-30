import { Sequelize } from "sequelize";
import dotenv from "dotenv";

const envFile =
  process.env.NODE_ENV === "test"
    ? ".env.test"
    : process.env.NODE_ENV === "production"
      ? ".env.production"
      : ".env";

dotenv.config({
  path: envFile,
});

const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD!,
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    dialect: "postgres",
    logging: false,

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
);

export const connectDatabase = async (): Promise<void> => {
  try {
    if (process.env.NODE_ENV === "test") {
      if (!process.env.DB_NAME?.endsWith("_test_db")) {
        throw new Error(
          "Unsafe test database configuration. Expected a database ending with _test_db.",
        );
      }
    }
    await sequelize.authenticate();
    console.log("PostgreSQL connected successfully!");

    await sequelize.sync({ alter: true });
  } catch (error) {
    console.error("PostgreSQL connection failed:", error);
    throw error;
  }
};

export default sequelize;
