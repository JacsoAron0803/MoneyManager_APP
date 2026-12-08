import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Registration } from './components/registration/registration';
import { Dashboard } from './components/dashboard/dashboard';
import { Wallets } from './components/wallets/wallets';
import { Categories } from './components/categories/categories';
import { Transactions } from './components/transactions/transactions';
import { Recurring } from './components/recurring/recurring';
import { Transfers } from './components/transfers/transfers';
import { Calendar } from './components/calendar/calendar';
import { Statistics } from './components/statistics/statistics';
import { Profile } from './components/profile/profile';

export const routes: Routes = [

  // Public routes

  { path: 'home', component: Home },

  { path: 'login', component: Login },

  { path: 'registration', component: Registration },

  // Private routes

  { path: 'dashboard', component: Dashboard },

  { path: 'wallets', component: Wallets },

  { path: 'categories', component: Categories },

  { path: 'transactions', component: Transactions },

  { path: 'recurring', component: Recurring },

  { path: 'transfers', component: Transfers },

  { path: 'calendar', component: Calendar },

  { path: 'statistics', component: Statistics },

  { path: 'profile', component: Profile },

  // Default route

  { path: '', redirectTo: '/home', pathMatch: 'full' },
];
