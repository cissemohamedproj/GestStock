// API Response
export interface ApiResponse<T, U = undefined> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  accessToken?: U;
}

// Jwt payload

export interface JwtPayload {
  id: number;
  email: string;
  role: "user" | "admin";
}

declare global {
  namespace Express {
    interface Locals {
      user?: JwtPayload;
    }
  }
}
