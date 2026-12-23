
import {
    Request,
    Response,
    NextFunction,
    ErrorRequestHandler
} from "express";

import {
    ValidationError,
    UniqueConstraintError,
    ForeignKeyConstraintError,
    DatabaseError,
    ConnectionError,
    TimeoutError
} from "sequelize";


import { AppError } from "../services/error.service.js";



// Global Error middleware to handle errors in the application

export const errorMiddleware: ErrorRequestHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  let statusCode = 500;
  let message = "Internal Server Error";
  let details: string[] | undefined;

  // 1. Erreurs personnalisées
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // 2. Erreurs de validation Sequelize
  else if (err instanceof ValidationError) {
    statusCode = 400;
    message = "Validation Error";

    details = err.errors.map(error => error.message);
  }

  // 3. Erreurs de données uniques
  else if (err instanceof UniqueConstraintError) {
    statusCode = 409;
    message = "This data already exists";

    details = err.errors.map(error => error.message);
  }

  // 4. Erreurs de clés étrangères
  else if (err instanceof ForeignKeyConstraintError) {
    statusCode = 409;
    message = "This operation is impossible because a resource is linked to another";
  }

  // 5. Erreurs de connexion à la base de données
  else if (
    err instanceof ConnectionError ||
    err instanceof TimeoutError
  ) {
    statusCode = 503;
    message = "Database service temporarily unavailable";
  }

  // 6. Autres erreurs SQL
  else if (err instanceof DatabaseError) {
    statusCode = 500;
    message = "An error occurred while performing the operation in the database";
  }

  // 7. Toutes les autres erreurs
  else {
    console.error("Unexpected error:", err);
  }

  // Journaliser les erreurs côté serveur
  console.error({
    method: req.method,
    url: req.originalUrl,
    statusCode,
    error: err.message,
    stack: err.stack
  });

  // Réponse HTTP
  res.status(statusCode).json({
    success: false,
    message,
    ...(details && { details })
  });
};