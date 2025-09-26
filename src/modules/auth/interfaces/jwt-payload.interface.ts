export interface JwtPayload {
  id: number;
  username: string;
  permissions: string[];
}