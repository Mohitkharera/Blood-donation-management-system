import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

interface Activity {
  icon: string;
  title: string;
  description: string;
  time: string;
}

interface BloodType {
  type: string;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage implements OnInit {
  totalDonors: number = 156;
  totalDonations: number = 342;
  livesSaved: number = 1026;
  thisMonth: number = 28;

  recentActivities: Activity[] = [
    {
      icon: 'person-add',
      title: 'New Donor Registered',
      description: 'Om kharera registered as a new donor',
      time: '2 hours ago'
    },
    {
      icon: 'water',
      title: 'Blood Donation Completed',
      description: 'Shivam donated 450ml of blood',
      time: '4 hours ago'
    },
    {
      icon: 'calendar',
      title: 'Appointment Scheduled',
      description: 'Ayush scheduled donation for tomorrow',
      time: '6 hours ago'
    },
    {
      icon: 'heart',
      title: 'Emergency Request',
      description: 'Urgent need for O- blood type',
      time: '1 day ago'
    }
  ];

  bloodTypes: BloodType[] = [
    { type: 'A+', count: 45, percentage: 29 },
    { type: 'A-', count: 12, percentage: 8 },
    { type: 'B+', count: 18, percentage: 12 },
    { type: 'B-', count: 6, percentage: 4 },
    { type: 'AB+', count: 8, percentage: 5 },
    { type: 'AB-', count: 3, percentage: 2 },
    { type: 'O+', count: 52, percentage: 33 },
    { type: 'O-', count: 12, percentage: 8 }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    
  }

  refreshData() {
  
    console.log('Refreshing dashboard data...');
  }

  viewDonors() {
    this.router.navigate(['/donors']);
  }

  viewHospitals() {
    this.router.navigate(['/hospital-list']);
  }

  addDonor() {
    this.router.navigate(['/donor-registration']);
  }

  scheduleDonation() {
   
    console.log('Navigate to schedule donation page');
  }

  viewReports() {
   
    console.log('Navigate to reports page');
  }
}
