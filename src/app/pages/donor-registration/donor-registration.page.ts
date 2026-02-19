import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';

interface DonorForm {
  fullName: string;
  age: number | null;
  gender: 'Male' | 'Female' | 'Other' | '';
  bloodType: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  lastDonationDate: string;
  emergencyDonor: boolean;
  notes: string;
}

@Component({
  selector: 'app-donor-registration',
  templateUrl: './donor-registration.page.html',
  styleUrls: ['./donor-registration.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DonorRegistrationPage {
  donor: DonorForm = {
    fullName: '',
    age: null,
    gender: '',
    bloodType: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    lastDonationDate: '',
    emergencyDonor: false,
    notes: ''
  };

  bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  states = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Punjab', 'Telangana', 'West Bengal', 'Kerala', 'Madhya Pradesh'];

  constructor(private toastController: ToastController) {}

  async submitForm() {
    if (!this.donor.fullName || !this.donor.bloodType || !this.donor.phone) {
      const toast = await this.toastController.create({
        message: 'Please fill in your name, blood type, and contact number.',
        duration: 2500,
        color: 'warning',
        position: 'top'
      });
      await toast.present();
      return;
    }

    const toast = await this.toastController.create({
      message: 'Donor registration submitted successfully!',
      duration: 2500,
      color: 'success',
      position: 'top'
    });

    await toast.present();
    this.resetForm();
  }

  resetForm() {
    this.donor = {
      fullName: '',
      age: null,
      gender: '',
      bloodType: '',
      phone: '',
      email: '',
      city: '',
      state: '',
      lastDonationDate: '',
      emergencyDonor: false,
      notes: ''
    };
  }
}
