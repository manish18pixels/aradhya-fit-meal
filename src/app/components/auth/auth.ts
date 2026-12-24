import { Component, output } from '@angular/core';
import { LoginComponent } from '../login/login';
import { RegistrationComponent } from '../registration/registration';

export interface AuthResult {
  action: 'login' | 'register';
  name: string;
}

@Component({
  imports: [LoginComponent, RegistrationComponent],
  selector: 'app-auth',
  templateUrl: './auth.html',
})
export class AuthComponent {
  readonly close = output<void>();
  readonly authenticated = output<AuthResult>();
  isRegistering = false;

  handleLogin(name: string): void {
    this.authenticated.emit({
      action: 'login',
      name,
    });
  }

  handleRegistration(name: string): void {
    this.authenticated.emit({
      action: 'register',
      name,
    });
  }
}
