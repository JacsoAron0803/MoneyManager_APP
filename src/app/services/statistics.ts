import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class StatisticsService {

  constructor(private api: ApiService) {}

  getTransactions() {
    return this.api.selectAll('transactions');
  }

  getWallets() {
    return this.api.selectAll('wallets');
  }

  getCategories() {
    return this.api.selectAll('categories');
  }
}