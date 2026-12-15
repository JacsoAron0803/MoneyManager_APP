import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsService } from '../../services/statistics';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-statistics',
  imports: [CommonModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics implements OnInit, AfterViewInit {

  @ViewChild('incomeExpenseChart') incomeExpenseChart!: ElementRef;
  @ViewChild('pieChart') pieChart!: ElementRef;

  transactions: any[] = [];
  categories: any[] = [];

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  charts: Chart[] = [];

  viewReady = false;
  dataReady = false;

  constructor(
  private statisticsService: StatisticsService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {
    this.loadTransactions();
    this.loadCategories();
  }

  ngAfterViewInit() {
    this.viewReady = true;

    if (this.dataReady) {
      this.createCharts();
    }
  }

  loadTransactions() {
    this.statisticsService.getTransactions().subscribe({
      next: (data: any) => {

        this.transactions = data;
        this.calculateStatistics();

        this.dataReady = true;

        this.cdr.detectChanges();

        if (this.viewReady) {
          this.createCharts();
        }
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

    for (let i = 0; i < this.transactions.length; i++) {

      if (this.transactions[i].type === 'income') {
        this.totalIncome += Number(this.transactions[i].amount);
      }

      if (this.transactions[i].type === 'expense') {
        this.totalExpense += Number(this.transactions[i].amount);
      }
    }

    this.balance = this.totalIncome - this.totalExpense;
  }

  getCategoryName(id: number) {

    for (let i = 0; i < this.categories.length; i++) {

      if (this.categories[i].id == id) {
        return this.categories[i].name;
      }
    }

    return '';
  }

  createCharts() {

    for (let i = 0; i < this.charts.length; i++) {
      this.charts[i].destroy();
    }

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
