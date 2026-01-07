import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../schemas/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly API_URL = 'https://api.freeprojectapi.com/api/UserApp';

  http = inject(HttpClient);

  getAllUsers() {
    return this.http.get(`${this.API_URL}/GetAllUsers`);
  }

  createNewUser(user: User) {
    return this.http.post(`${this.API_URL}/CreateNewUser`, user);
  }
}
