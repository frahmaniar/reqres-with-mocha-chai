export interface User {
  id?: number;
  name: string;
  job: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserResponse {
  id: number;
  name: string;
  job: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PagedUsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: UserData[];
}

export interface UserData {
  id: number;
  first_name: string;
  last_name: string;
  avatar?: string;
  email?: string;
}

export interface ApiError {
  error: string;
}
