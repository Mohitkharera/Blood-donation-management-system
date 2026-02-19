import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/get-started',
    pathMatch: 'full'
  },
  {
    path: 'get-started',
    loadComponent: () => import('./pages/get-started/get-started.page').then(m => m.GetStartedPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'donors',
    loadComponent: () => import('./pages/donors/donors.page').then(m => m.DonorsPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage)
  },
  {
    path: 'hospital-list',
    loadComponent: () => import('./pages/hospital-list/hospital-list.page').then(m => m.HospitalListPage)
  },
  {
    path: 'donor-registration',
    loadComponent: () => import('./pages/donor-registration/donor-registration.page').then(m => m.DonorRegistrationPage)
  }
];
