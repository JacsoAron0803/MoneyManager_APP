import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  totalBalance = 0;
  monthlyIncome = 0;
  monthlyExpenses = 0;
  Balance = 0;

  currency = 'HUF';
  loading = true;
  errorMessage = '';

  walletsLoaded = false;
  statisticsLoaded = false;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;
    this.errorMessage = '';

    this.totalBalance = 0;
    this.monthlyIncome = 0;
    this.monthlyExpenses = 0;
    this.Balance = 0;

    this.walletsLoaded = false;
    this.statisticsLoaded = false;

    this.api.selectAll('wallets').subscribe({
      next: (wallets: any) => {

        const list = Array.isArray(wallets) ? wallets : [];

        if (list.length === 0) {
          this.walletsLoaded = true;
          this.checkLoading();
        } else {
          this.currency = list[0].currency || 'HUF';

          let loaded = 0;

          for (let i = 0; i < list.length; i++) {
            this.api.select('wallets', list[i].id + '/balance').subscribe({
              next: (result: any) => {
                this.totalBalance += Number(result.balance) || 0;
                loaded++;

                if (loaded === list.length) {
                  this.walletsLoaded = true;
                  this.checkLoading();
                }
              },
              error: () => {
                loaded++;
                this.errorMessage = 'Unable to load wallet balance.';

                if (loaded === list.length) {
                  this.walletsLoaded = true;
                  this.checkLoading();
                }
              }
            });
          }
        }
      },
      error: () => {
        this.errorMessage = 'Unable to load wallets.';
        this.walletsLoaded = true;
        this.checkLoading();
      }
    });

    this.api.selectAll('statistics/monthly').subscribe({
      next: (data: any) => {
        this.monthlyIncome = Number(data.totalIncome) || 0;
        this.monthlyExpenses = Number(data.totalExpense) || 0;
        this.Balance = this.monthlyIncome - this.monthlyExpenses;

        this.statisticsLoaded = true;
        this.checkLoading();
      },
      error: () => {
        this.errorMessage = 'Unable to load monthly statistics.';
        this.statisticsLoaded = true;
        this.checkLoading();
      }
    });
  }

  checkLoading() {
    if (this.walletsLoaded && this.statisticsLoaded) {
      this.loading = false;
    }
    this.cdr.detectChanges();
  }
}
