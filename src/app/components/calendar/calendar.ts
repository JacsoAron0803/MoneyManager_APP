import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import moment from 'moment';

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar implements OnInit {

  month = moment();
  monthTitle = '';
  days: any[] = [];
  transactions: any[] = [];

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCalendar();
  }

  loadCalendar() {

    this.monthTitle = this.month.format('MMMM YYYY');

    let start = this.month.format('YYYY-MM-01');
    let end = this.month.format('YYYY-MM-') + this.month.daysInMonth();

    this.days = [];

    let firstDay = moment(start);
    let lastDay = moment(end);

    let startDay = firstDay.day();

    if (startDay === 0) {
      startDay = 7;
    }

    firstDay.subtract(startDay - 1, 'days');

    let endDay = lastDay.day();

    if (endDay === 0) {
      endDay = 7;
    }

    lastDay.add(7 - endDay, 'days');

    while (firstDay.format('YYYY-MM-DD') <= lastDay.format('YYYY-MM-DD')) {

      this.days.push({
        date: firstDay.format('YYYY-MM-DD'),
        number: Number(firstDay.format('D')),
        currentMonth: firstDay.month() === this.month.month(),
        income: 0,
        expense: 0
      });

      firstDay.add(1, 'days');
    }

    this.apiService.selectAll('calendar?start=' + start + '&end=' + end).subscribe({
      next: (res: any) => {
        console.log('Calendar adatok:', res);
        this.transactions = res;
        for (let i = 0; i < this.transactions.length; i++) {
          let date = moment(this.transactions[i].transaction_date).format('YYYY-MM-DD');
          for (let j = 0; j < this.days.length; j++) {
            if (this.days[j].date === date) {
              if (this.transactions[i].type === 'income') {
                this.days[j].income += Number(this.transactions[i].amount);
              }
              if (this.transactions[i].type === 'expense') {
                this.days[j].expense += Number(this.transactions[i].amount);
              }
            }
          }
        }
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  previousMonth() {
    this.month.subtract(1, 'month');
    this.loadCalendar();
  }

  nextMonth() {
    this.month.add(1, 'month');
    this.loadCalendar();
  }

}
