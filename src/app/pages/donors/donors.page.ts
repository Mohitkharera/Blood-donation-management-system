import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

interface Donor {
  id: number;
  name: string;
  bloodGroup: string;
  phone: string;
  email: string;
  location: string;
  lastDonation: string;
  status: string;
}

@Component({
  selector: 'app-donors',
  templateUrl: './donors.page.html',
  styleUrls: ['./donors.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class DonorsPage implements OnInit {
  searchTerm: string = '';
  selectedBloodGroup: string = '';
  donors: Donor[] = [];
  filteredDonors: Donor[] = [];
  bloodGroups: string[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  totalDonors: number = 0;
  availableDonors: number = 0;
  recentDonations: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadDonors();
    this.calculateStats();
  }

  loadDonors() {
    
    this.donors = [
      {
        id: 1,
        name: 'Akanksha singh',
        bloodGroup: 'A+',
        phone: '+91 (555) 123-4567',
        email: 'akanksha.singh@gmail.com',
        location: 'Patna, Bihar',
        lastDonation: '2 weeks ago',
        status: 'Available'
      },
      {
        id: 2,
        name: 'Atul kumar',
        bloodGroup: 'O-',
        phone: '+91 (555) 234-5678',
        email: 'atul.kumar@gmail.com',
        location: 'Rohtak, Haryana',
        lastDonation: '1 month ago',
        status: 'Available'
      },
      {
        id: 3,
        name: 'Amit sharma',
        bloodGroup: 'B+',
        phone: '+91 (555) 345-6789',
        email: 'amitsharma01@gmail.com',
        location: 'jalandhar,punjab',
        lastDonation: '3 weeks ago',
        status: 'Not Available'
      },
      {
        id: 4,
        name: 'Naman sharma',
        bloodGroup: 'AB+',
        phone: '+91 (555) 456-7890',
        email: 'naman2001@gmail.com',
        location: 'Rewari, Haryana',
        lastDonation: '1 week ago',
        status: 'Available'
      },
      {
        id: 5,
        name: 'Monika kharera',
        bloodGroup: 'O+',
        phone: '+91 (555) 567-8901',
        email: 'monikakharera@gmail.com',
        location: 'sonipat, haryana',
        lastDonation: '2 months ago',
        status: 'Available'
      },
      {
        id: 6,
        name: 'OM kharera',
        bloodGroup: 'A-',
        phone: '+91 (555) 678-9012',
        email: 'omkharera2007@gmail.com',
        location: 'Rewari, Haryana',
        lastDonation: '3 weeks ago',
        status: 'Available'
      },
      {
        id: 7,
        name: 'Vaibhav gupta',
        bloodGroup: 'o-',
        phone: '+91 (555) 678-9012',
        email: 'vaibhavgupta2007@gmail.com',
        location: 'Jalandhar, Punjab',
        lastDonation: '9 weeks ago',
        status: 'Available'
      },
      {
        id: 8,
        name: 'Sakshi sharma',
        bloodGroup: 'B-',
        phone: '+91 (555) 000-9000',
        email: 'sharmasakshi@gmail.com',
        location: 'Kangra, Himachal pradesh',
        lastDonation: '3 days ago',
        status: 'Available'
      },
      {
        id: 9,
        name: 'Aadya sinha',
        bloodGroup: 'A-',
        phone: '+91 (555) 756-6766',
        email: 'sinhaji@gmail.com',
        location: 'Patna, Bihar',
        lastDonation: '3 weeks ago',
        status: 'Available'
      },
      {
        id: 10,
        name: 'Akshat verma',
        bloodGroup: '0+',
        phone: '+91 (555) 678-8989',
        email: 'vermaji@gmail.com',
        location: 'Banaras, Uttar pradesh',
        lastDonation: '3 weeks ago',
        status: 'Available'
      },
      {
        id: 11,
        name: 'Harshvardhan singh',
        bloodGroup: '0-',
        phone: '+91 (555) 678-6543',
        email: 'vardhanji@gmail.com',
        location: 'Mhendergarh, Haryana',
        lastDonation: '3 weeks ago',
        status: 'Available'
      }
    ];
    
    this.filteredDonors = [...this.donors];
  }

  calculateStats() {
    this.totalDonors = this.donors.length;
    this.availableDonors = this.donors.filter(d => d.status === 'Available').length;
    this.recentDonations = this.donors.filter(d => 
      d.lastDonation.includes('week') || d.lastDonation.includes('1 month')
    ).length;
  }

  filterDonors() {
    this.applyFilters();
  }

  filterByBloodGroup(bloodGroup: string) {
    this.selectedBloodGroup = this.selectedBloodGroup === bloodGroup ? '' : bloodGroup;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredDonors = this.donors.filter(donor => {
      const matchesSearch = !this.searchTerm || 
        donor.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        donor.bloodGroup.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesBloodGroup = !this.selectedBloodGroup || 
        donor.bloodGroup === this.selectedBloodGroup;
      
      return matchesSearch && matchesBloodGroup;
    });
  }

  refreshDonors() {
    this.loadDonors();
    this.calculateStats();
    this.searchTerm = '';
    this.selectedBloodGroup = '';
    this.applyFilters();
  }

  addNewDonor() {
    
    console.log('Navigate to add donor page');
  }

  viewDonorDetails(donor: Donor) {
    
    console.log('View donor details:', donor);
  }

  contactDonor(donor: Donor, event: Event) {
    event.stopPropagation();
    
    console.log('Contact donor:', donor);
  }
}
