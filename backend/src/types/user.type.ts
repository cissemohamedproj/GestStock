

export interface UserAttributes {
    id?: number;
    firstName: string;
    lastName: string;
    phone: string;
    role: "user" | "admin";
    email: string;
    password: string;
}


export interface UserLoginAttributes{
    email: string;
    role: "user" | "admin";
    password: string;
}



export interface CreateUserDTO {
  firstName: string;
  lastName: string;
  phone: string;
  role: "user" | "admin";
  email: string;
  password: string;
}

export interface UserResponseDTO {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  role: "user" | "admin";
  email: string;
}


export interface UserLoginDTO {
  id?: number;
  email: string;
  password: string;
  role: "user" | "admin";
}

export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  role?: "user" | "admin";
}