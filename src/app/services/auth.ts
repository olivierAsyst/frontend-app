import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  public users : any = {
    admin: { password: '1234', roles: ['STUDENT', 'ADMIN'] },    
    user1: { password: '4321', roles: ['STUDENT'] }    
  }

  public username: any;
  public isAuthenticated: boolean = false;
  public roles: string[] = [];

  constructor(private router: Router) { }
  
  login(username: string, password: string): boolean {
    if(this.users[username] && this.users[username]['password'] === password) {
      this.username = username;
      this.isAuthenticated = true;
      this.roles = this.users[username]['roles'];
      return true;
    }
    return false;
  }

    logout() {
      this.username = undefined;
      this.isAuthenticated = false;
      this.roles = [];
      this.router.navigateByUrl('');
  }
}
