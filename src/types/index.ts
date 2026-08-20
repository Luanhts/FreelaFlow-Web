export interface User {
  id: string;
  name: string;
  email: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
