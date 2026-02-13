import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  _id?: string;
  email: string;
  password?: string;
  isAdmin: boolean;
  pokemons: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserDto {
  email: string;
  password: string;
  isAdmin?: boolean;
  pokemons?: string[];
}

export interface UpdateUserDto {
  password?: string;
  isAdmin?: boolean;
  pokemons?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  register(user: CreateUserDto): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/me`);
  }

  updateUser(userId: string, updateDto: UpdateUserDto): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${userId}`, updateDto);
  }

  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }

  listUsers(page = 1, limit = 11): Observable<{ items: User[]; total: number; page: number; limit: number }> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }
}
