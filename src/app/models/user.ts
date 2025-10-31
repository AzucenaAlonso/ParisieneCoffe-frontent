// user.model.ts
export interface User {
  _id?: string;              // lo genera MongoDB automáticamente
  name: string;              // nombre del usuario
  email: string;             // email (único)
  password?: string;         // opcional (no siempre se devuelve por seguridad)
  role?: 'user' | 'admin';   // tipo de usuario
  createdAt?: Date;          // fecha de registro
  updatedAt?: Date;          // última actualización
}
