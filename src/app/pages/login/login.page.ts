import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  async onLogin() {
    if (this.email && this.password) {
      
      if (this.email === 'admin001' && this.password === '12316845') {
        
        this.router.navigate(['/home']);
      } else {
        
        await this.showInvalidCredentialsAlert();
      }
    } else {
   
      await this.showMissingCredentialsAlert();
    }
  }

  async showInvalidCredentialsAlert() {
    const alert = await this.alertController.create({
      header: 'Login Failed',
      message: 'Invalid username or password. Please try again.',
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  async showMissingCredentialsAlert() {
    const alert = await this.alertController.create({
      header: 'Missing Information',
      message: 'Please enter both username and password.',
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  continueAsGuest() {
    this.router.navigate(['/donors']);
  }

  goToSignup() {
    
    console.log('Navigate to signup');
  }
}
