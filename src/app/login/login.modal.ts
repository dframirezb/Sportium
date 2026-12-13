import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonIcon, IonInput, IonInputPasswordToggle, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close } from 'ionicons/icons';

@Component({
  selector: 'app-login-modal',
  templateUrl: 'login.modal.html',
  styleUrls: ['login.modal.scss'],
  imports: [FormsModule, IonButton, IonIcon, IonInput, IonInputPasswordToggle],
})
export class LoginComponent {
  private readonly modal = inject(ModalController);

  public username = '';
  public password = '';

  constructor() {
    addIcons({ close });
  }

  public close(role: 'cancel' | 'login' | 'register' = 'cancel'): void {
    void this.modal.dismiss({ username: this.username }, role);
  }
}
