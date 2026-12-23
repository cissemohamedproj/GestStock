
import dotenv from "dotenv";

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);

const startServer = async (): Promise<void> => {
  try {
    // Connexion à PostgreSQL
    await connectDatabase();

    // Démarrage du serveur Express
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

startServer();
