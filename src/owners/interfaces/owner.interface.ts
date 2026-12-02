export interface IOwner {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  cpf: string;
  address: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
