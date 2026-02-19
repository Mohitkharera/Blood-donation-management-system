import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Geolocation, PermissionStatus } from '@capacitor/geolocation';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Hospital {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

@Component({
  selector: 'app-hospital-list',
  templateUrl: './hospital-list.page.html',
  styleUrls: ['./hospital-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HospitalListPage {
  hospitals: Hospital[] = [
    {
      name: 'All India Institute of Medical Sciences (AIIMS)',
      address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi, Delhi 110029',
      latitude: 28.5672,
      longitude: 77.2100
    },
    {
      name: 'Safdarjung Hospital',
      address: 'Ring Road, Opp. AIIMS Hospital, New Delhi, Delhi 110029',
      latitude: 28.5627,
      longitude: 77.2059
    },
    {
      name: 'Fortis Hospital',
      address: 'Sector B, Pocket 1, Aruna Asaf Ali Marg, Vasant Kunj, New Delhi, Delhi 110070',
      latitude: 28.5205,
      longitude: 77.1506
    },
    {
      name: 'Apollo Hospitals',
      address: 'Plot No. 131, A, Dhaula Kuan Enclave I, New Delhi, Delhi 110010',
      latitude: 28.5856,
      longitude: 77.1660
    },
    {
      name: 'Tata Memorial Hospital',
      address: 'Dr Ernest Borges Rd, Parel East, Parel, Mumbai, Maharashtra 400012',
      latitude: 18.9886,
      longitude: 72.8365
    },
    {
      name: 'Lilavati Hospital and Research Centre',
      address: 'A-791, Bandra Reclamation, Bandra West, Mumbai, Maharashtra 400050',
      latitude: 19.0496,
      longitude: 72.8274
    },
    {
      name: 'Christian Medical College (CMC)',
      address: 'Ida Scudder Rd, Vellore, Tamil Nadu 632004',
      latitude: 12.9249,
      longitude: 79.1355
    },
    {
      name: 'Kasturba Medical College Hospital',
      address: 'Madikeri Rd, Madhav Nagar, Manipal, Karnataka 576104',
      latitude: 13.3540,
      longitude: 74.7844
    },
    {
      name: 'Sri Ramachandra Medical Centre',
      address: 'No.1, Ramachandra Nagar, Porur, Chennai, Tamil Nadu 600116',
      latitude: 13.0379,
      longitude: 80.1588
    },
    {
      name: 'Manipal Hospital',
      address: '98, HAL Old Airport Rd, Kodihalli, Bengaluru, Karnataka 560017',
      latitude: 12.9607,
      longitude: 77.6467
    },
    {
      name: 'Narayana Health City',
      address: '258/A, Bommasandra Industrial Area, Anekal Taluk, Bengaluru, Karnataka 560099',
      latitude: 12.8193,
      longitude: 77.6959
    },
    {
      name: 'Medanta - The Medicity',
      address: 'Sector 38, Gurugram, Haryana 122001',
      latitude: 28.4260,
      longitude: 77.0400
    },
    {
      name: 'PGIMER Chandigarh',
      address: 'Sector 12, Chandigarh, 160012',
      latitude: 30.7589,
      longitude: 76.7781
    },
    {
      name: 'Ruby Hall Clinic',
      address: '40, Sasoon Road, Sangamvadi, Pune, Maharashtra 411001',
      latitude: 18.5314,
      longitude: 73.8787
    },
    {
      name: 'IMS and SUM Hospital',
      address: 'K-8, Kalinga Nagar, Bhubaneswar, Odisha 751003',
      latitude: 20.2826,
      longitude: 85.8035
    }
  ];

  currentLocation?: { latitude: number; longitude: number; accuracy?: number };
  locationError?: string;
  isFetchingLocation = false;
  selectedHospital?: Hospital;
  mapUrl?: SafeResourceUrl;
  isMapOpen = false;

  constructor(private sanitizer: DomSanitizer) {}

  async locateUser(): Promise<void> {
    this.locationError = undefined;
    this.isFetchingLocation = true;

    try {
      let permissions: PermissionStatus = await Geolocation.checkPermissions();
      if (permissions.location === 'denied' || permissions.coarseLocation === 'denied') {
        permissions = await Geolocation.requestPermissions();
      }

      if (permissions.location === 'denied' || permissions.coarseLocation === 'denied') {
        this.locationError = 'Location permission denied. Please enable location services for this app.';
        return;
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });

      this.currentLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      };
    } catch (error) {
      this.locationError = error instanceof Error ? error.message : 'Unable to fetch location. Please try again.';
    } finally {
      this.isFetchingLocation = false;
    }
  }

  openMap(hospital: Hospital): void {
    this.selectedHospital = hospital;
    const url = `https://www.google.com/maps?q=${hospital.latitude},${hospital.longitude}&z=16&output=embed`;
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.isMapOpen = true;
  }

  closeMap(): void {
    this.isMapOpen = false;
    this.selectedHospital = undefined;
    this.mapUrl = undefined;
  }
}
