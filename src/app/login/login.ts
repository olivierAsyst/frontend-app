import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  public loginForm! : FormGroup
  public message! : string

  constructor(private fb: FormBuilder, 
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: this.fb.control(''),
      password: this.fb.control('')
    })
  }

  login() {
    let username = this.loginForm.value.username;
    let password = this.loginForm.value.password;
    const isAuthenticated = this.authService.login(username, password);
    if (isAuthenticated) {
      this.message = 'Login successful';
      this.router.navigateByUrl('/admin');
    } else {
      this.message = 'Invalid username or password';
    }
  }
}
