import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(username: string, password: string) {
    console.log(`username: ${username}, password: ${password}`);
  }
}
