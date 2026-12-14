import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticsService } from '../../services/statistics';
import { Chart } from 'chart.js/auto';
import { ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-statistics',
  imports: [CommonModule, FormsModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics implements OnInit {

  transactions: any[] = [];
  wallets: any[] = [];
  categories: any[] = [];

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  constructor(private statisticsService: StatisticsService) {}

  ngOnInit() {
    this.loadTransactions();
    this.loadWallets();
    this.loadCategories();
  }

  loadTransactions() {
    this.statisticsService.getTransactions().subscribe({
      next: (data: any) => {
        this.transactions = data;
        this.calculateStatistics();
      },
      error: (err) => console.log(err)
    });
  }

  loadWallets() {
    this.statisticsService.getWallets().subscribe({
      next: (data: any) => {
        this.wallets = data;
      },
      error: (err) => console.log(err)
    });
  }

  loadCategories() {
    this.statisticsService.getCategories().subscribe({
      next: (data: any) => {
        this.categories = data;
      },
      error: (err) => console.log(err)
    });
  }

  calculateStatistics() {
    this.totalIncome = 0;
    this.totalExpense = 0;

    this.transactions.forEach(t => {
      if (t.type === 'income') {
        this.totalIncome += Number(t.amount);
      }

      if (t.type === 'expense') {
        this.totalExpense += Number(t.amount);
      }
    });

    this.balance = this.totalIncome - this.totalExpense;
  }

  @ViewChild('incomeExpenseChart') incomeExpenseChart!: ElementRef;
  @ViewChild('pieChart') pieChart!: ElementRef;

  charts: Chart[] = [];

  createCharts() {

    this.charts.forEach(chart => chart.destroy());

    const barChart = new Chart(this.incomeExpenseChart.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Income', 'Expenses'],
        datasets: [{
          label: 'Amount (HUF)',
          data: [this.totalIncome, this.totalExpense]
        }]
      }
    });

    const pieChart = new Chart(this.pieChart.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Income', 'Expenses'],
        datasets: [{
          data: [this.totalIncome, this.totalExpense]
        }]
      }
    });

    this.charts = [barChart, pieChart];
  }

}