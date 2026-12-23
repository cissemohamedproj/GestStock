

// API Response
export interface ApiResponse<T, U = undefined> {
  message: string;
  data?: T;
  error?: string;
  access_token?: U;
}

// Jwt payload

export interface JwtPayload {
    id: number;
    email: string;
    role?: string;
}

