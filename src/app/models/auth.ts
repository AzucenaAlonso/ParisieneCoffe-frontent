// auth.model.ts
export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export type LoginResponse = AuthResponse;
export interface AuthResponse {
  token: string;     // JWT devuelto por el backend
  user: {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
  };
}

