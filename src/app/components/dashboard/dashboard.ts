import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from '@angular/common';
import {MessageService} from "../../services/message";
import { Chart } from 'chart.js/auto';
import { Router } from '@angular/router';
import moment from 'moment';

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

  wallets: any[] = [];
  transactions: any[] = [];
  allTransactions: any[] = [];

  walletsLoaded = false;
  statisticsLoaded = false;
  transactionsLoaded = false;

  chart: any;

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;

    this.totalBalance = 0
    this.monthlyIncome = 0
    this.monthlyExpenses = 0
    this.Balance = 0
    this.wallets = []
    this.transactions = []
    this.allTransactions = []

    this.walletsLoaded = false
    this.statisticsLoaded = false
    this.transactionsLoaded = false

    this.loadWallets()
    this.loadStatistics()
    this.loadTransactions()

    }

    loadWallets() {
    this.api.selectAll('wallets').subscribe({
      next: (res: any) => {
        this.wallets = Array.isArray(res) ? res : []

        if (this.wallets.length === 0) {
          this.walletsLoaded = true;
          this.checkLoading();
        } else {
          this.currency = this.wallets[0].currency;

          let loaded = 0;

          for (let i = 0; i < this.wallets.length; i++) {
            this.api.select('wallets', this.wallets[i].id + '/balance').subscribe({
              next: (result: any) => {
                this.wallets[i].balance = Number(result.balance)
                this.totalBalance += this.wallets[i].balance
                loaded++

                if (loaded === this.wallets.length) {
                  this.walletsLoaded = true
                  this.checkLoading()
                }
              },
              error: (err) => {
                loaded++;
                this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')

                if (loaded === this.wallets.length) {
                  this.walletsLoaded = true
                  this.checkLoading()
                }
              }
            });
          }
        }
      },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        this.walletsLoaded = true;
        this.checkLoading();
      }
    });
    
  }
  loadStatistics() {
    this.api.selectAll('statistics/monthly').subscribe({
      next: (data: any) => {
        this.monthlyIncome = Number(data.totalIncome) || 0;
        this.monthlyExpenses = Number(data.totalExpense) || 0;
        this.Balance = this.monthlyIncome - this.monthlyExpenses;

        this.statisticsLoaded = true;
        this.checkLoading();
      },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        this.statisticsLoaded = true;
        this.checkLoading();
      }
    })
  }

  loadTransactions() {
    this.api.selectAll('transactions').subscribe({
      next: (res: any) => {
        this.allTransactions = Array.isArray(res) ? res : []
        this.transactions = this.allTransactions.slice(-10).reverse()

        this.transactionsLoaded = true
        this.checkLoading()
      },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
        this.transactionsLoaded = true
        this.checkLoading()
      }
    })
  }
  checkLoading() {
    if (this.walletsLoaded && this.statisticsLoaded && this.transactionsLoaded) {
      this.loading = false;
      this.cdr.detectChanges();
      this.drawChart();
    }
    this.cdr.detectChanges();
  }

  openWallet(wallet: any) {
    this.router.navigate(['/wallets', wallet.id]);
  }
  formatDate(date: any) {
    return moment(date).format('YYYY-MM-DD');
  }

  drawChart() {
  const labels: string[] = []
  const incomes: number[] = []
  const expenses: number[] = []

  for (let i = 5; i >= 0; i--) {
    labels.push(moment().subtract(i, 'months').format('YYYY MMM'))
    incomes.push(0)
    expenses.push(0)
  }

  for (let i = 0; i < this.allTransactions.length; i++) {
    const t = this.allTransactions[i]
    const amount = Number(t.amount)

    const diff = moment().startOf('month').diff(moment(t.transaction_date).startOf('month'), 'months')

    if (diff >= 0 && diff <= 5) {
      const index = 5 - diff

      if (t.type === 'income') {
        incomes[index] += amount
      } else {
        expenses[index] += amount
      }
    }
  }

  if (this.chart) {
    this.chart.destroy()
  }

  this.chart = new Chart('chartCanvas', {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        { label: 'Income', data: incomes, backgroundColor: '#198754' },
        { label: 'Expense', data: expenses, backgroundColor: '#dc3545' }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

}
