import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class LoginComponent {
  readonly authenticated = output<string>();
  readonly registerClick = output<void>();
  email = '';
  password = '';

  submit(): void {
    this.authenticated.emit(this.email.split('@')[0]);
  }
}
