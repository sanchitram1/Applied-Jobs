export interface User {
  id: string;
  name: string;
}

export interface Application {
  id: string;
  date: string;
  company: string;
  position: string;
  userId: string;
}

export interface ApplicationsState {
  users: User[];
  applications: Application[];
}