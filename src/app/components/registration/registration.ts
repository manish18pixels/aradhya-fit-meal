import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-registration',
  templateUrl: './registration.html',
})
export class RegistrationComponent {
  readonly registered = output<string>();
  readonly loginClick = output<void>();
  name = '';
  email = '';
  password = '';

  submit(): void {
    this.registered.emit(this.name.trim());
  }
}
