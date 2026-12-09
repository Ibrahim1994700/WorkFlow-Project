import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { ChartData, ChartOptions } from 'chart.js';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-most-used-requests',
  standalone: true,
  imports: [ChartModule, TranslatePipe],
  templateUrl: './most-used-requests.html',
  styleUrl: './most-used-requests.css',
})
export class MostUsedRequests implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  visibleDatasets = [true, true];

  constructor(private readonly translate: TranslateService) {}

  ngOnInit(): void {
    this.translate.onLangChange
      .pipe(
        startWith(null),
        switchMap(() =>
          this.translate.get([
            'REQUESTS_CHART.LEAVE',
            'REQUESTS_CHART.ANNUAL_LEAVE',
          ]),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((translations: Record<string, string>) => {
        this.chartData = {
          ...this.chartData,
          datasets: this.chartData.datasets.map((dataset, index) => ({
            ...dataset,
            label: index === 0
              ? translations['REQUESTS_CHART.LEAVE']
              : translations['REQUESTS_CHART.ANNUAL_LEAVE'],
          })),
        };
      });
  }


  chartData: ChartData<'line'> = {
    labels: [
      'Feb 2026',
      'Mar 2026',
      'Apr 2026',
      'May 2026',
      'Jun 2026',
      'Jul 2026',
      'Aug 2026',
      'Sep 2026',
      'Oct 2026',
      'Nov 2026',
      'Dec 2026'
    ],

    datasets: [
      {
        label: 'REQUESTS_CHART.LEAVE',
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        borderColor: '#e69a29',
        borderWidth: 2,
        fill: false,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
      {
        label: 'REQUESTS_CHART.ANNUAL_LEAVE',
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0],
        borderColor: '#559b8e',
        borderWidth: 2,
        backgroundColor: 'rgba(85, 155, 142, 0.14)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
    ]
  };

  chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },

    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true,
        mode: 'index',
        intersect: false,
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: { stepSize: 1 },
        grid: { color: '#edf1f6' },
      },
      x: {
        grid: { display: false },
        ticks: { maxRotation: 0, maxTicksLimit: 6 },
      },
    }
  };

  toggleDataset(index: number): void {
    const visible = !this.visibleDatasets[index];
    this.visibleDatasets = this.visibleDatasets.map((current, i) =>
      i === index ? visible : current,
    );
    this.chartData = {
      ...this.chartData,
      datasets: this.chartData.datasets.map((dataset, i) => ({
        ...dataset,
        hidden: !this.visibleDatasets[i],
      })),
    };
  }

legendItems = [
  {
    label: 'REQUESTS_CHART.LEAVE',
    color: '#e69a29'
  },
  {
    label: 'REQUESTS_CHART.ANNUAL_LEAVE',
    color: '#559b8e'
  }
];
}
