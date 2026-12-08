export interface User {
  ID: number;
  name: string;
  email: string;
  password: string;
  confirm: string;
  role: string;
  created_at?: string;
  updated_at?: string;
}