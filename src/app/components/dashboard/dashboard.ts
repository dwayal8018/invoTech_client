import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../services/theme-service';

// Chart.js imports
import { Chart, registerables } from 'chart.js';
import { CommonModule, DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DatePipe, MatIconModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  // KPI / Metrics mock data
  salesToday = { value: 12500, trend: 12 }; // in Rs
  lowStock = { count: 5 };
  pendingBorrowings = { value: 3200, dueToday: 2 };
  expiryAlerts = { count: 3 };

  // Recent Sales mock
  recentSales = [
    { invoice: 'INV-001', customer: 'Ramesh Kumar', total: 1200, date: new Date(), status: 'Paid' },
    { invoice: 'INV-002', customer: 'Sita Devi', total: 800, date: new Date(), status: 'Pending' },
    { invoice: 'INV-003', customer: 'Amit Sharma', total: 1500, date: new Date(), status: 'Paid' },
  ];

  // Chart references
  monthlySalesChart: any;
  stockDistributionChart: any;

  constructor(public themeService: ThemeService) { }

  ngOnInit(): void {
    this.initCharts();
  }

  initCharts() {
    // Monthly Sales Trend Chart
    const salesCtx = (document.getElementById('monthlySalesChart') as HTMLCanvasElement).getContext('2d');
    this.monthlySalesChart = new Chart(salesCtx!, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Sales (₹)',
          data: [5000, 7000, 8000, 12000, 9000, 12500],
          borderColor: '#59b6db',
          backgroundColor: 'rgba(89,182,219,0.2)',
          tension: 0.4,
          fill: true,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
          x: { grid: { display: false } }
        }
      }
    });

    // Stock Distribution Pie Chart
    const stockCtx = (document.getElementById('stockDistributionChart') as HTMLCanvasElement).getContext('2d');
    this.stockDistributionChart = new Chart(stockCtx!, {
      type: 'doughnut',
      data: {
        labels: ['Safe Stock', 'Low Stock', 'Expiring Soon'],
        datasets: [{
          data: [120, 5, 3],
          backgroundColor: ['#4caf50', '#ff4d4d', '#ff9900'],
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }
}
