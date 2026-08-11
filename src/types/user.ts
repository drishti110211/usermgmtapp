export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo?: Geo;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: Address;
  company: Company;
}

export interface CreateUserPayload {
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
  address?: Partial<Address>;
  company?: Partial<Company>;
}

export interface UpdateUserPayload {
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: Partial<Address>;
  company?: Partial<Company>;
}

export type CreateUserInput = CreateUserPayload;
export type UpdateUserInput = UpdateUserPayload;

export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
