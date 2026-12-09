import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { buildDynamicForm } from '../../../../../../shared/Functions';
import { MostUsedRequests } from '../../../../../../shared/Components/most-used-requests/most-used-requests';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import { ChartData, ChartOptions } from 'chart.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-home-component',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MostUsedRequests, TranslatePipe, ChartModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  constructor(private router: Router) {}

  selectedBranch = 'كل الفروع';
  selectedEmployee = 'الكل';
  selectedService = 'الكل';
  startDate = '2024/05/01';
  endDate = '2024/05/31';
  private readonly cd = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly translate = inject(TranslateService);
  private readonly platformId = inject(PLATFORM_ID);
  data: ChartData<'doughnut'> | null = null;
  options: ChartOptions<'doughnut'> | null = null;

  SearchForm = new FormGroup({});


  formBuilder = {
    formControl: [] as FieldConfig[],
  };



  filterFormData: FormField = {
    formCnfiguration: {
      layout: 'grid',
      columns: 4,
      gap: 20,
      labelPosition: 'top',
      name: 'filterForm',
      row: 1,
    },
    fields: [
      {
        type: 'text',
        name: 'name1',
        id: 'name1',
        formControlName: 'name1',
        labelEn: 'label3',
        labelAr: 'ليبل 3',
        value: 'deault',
        placeholderAr: 'بلايهولدر 3',
        placeholderEn: 'placeholder3',
        sort: 3,
        isRequired: true,
        errorConfiuration: {
          errorMessageAr: 'هذا الحقل مطلوب',
          errorMessageEn: 'This field is required',
          errorMessagePosition: 'bottom',
          errorMessageColor: 'red',
          errorMessageFontSize: 12,
        },
      },
      {
        type: 'number',
        name: 'name2',
        id: 'name2',
        formControlName: 'name2',
        labelEn: 'label2',
        labelAr: 'ليبل 2',
        value: 'deault',
        placeholderAr: 'بلايهولدر 2',
        placeholderEn: 'placeholder2',
        sort: 2,
        isRequired: true,
        errorConfiuration: {
          errorMessageAr: 'هذا الحقل مطلوب',
          errorMessageEn: 'This field is required',
          errorMessagePosition: 'bottom',
          errorMessageColor: 'red',
          errorMessageFontSize: 12,
        },
      },
      {
        type: 'text',
        name: 'name1',
        id: 'name1',
        formControlName: 'name1',
        labelEn: 'label1',
        labelAr: 'ليبل 1',
        value: 'deault',
        placeholderAr: 'بلايهولدر 3',
        placeholderEn: 'placeholder3',
        sort: 3,
        isRequired: true,
        errorConfiuration: {
          errorMessageAr: 'هذا الحقل مطلوب',
          errorMessageEn: 'This field is required',
          errorMessagePosition: 'bottom',
          errorMessageColor: 'red',
          errorMessageFontSize: 12,
        },
      },
    ],
  };


  ngOnInit(): void {
    const { formGroup, formBuilder } = buildDynamicForm(
      this.filterFormData,
      this.formBuilder,
      this.SearchForm,
    );
    this.SearchForm = formGroup;
    this.formBuilder = formBuilder;

    console.log('SearchForm:', this.SearchForm.value);
    console.log('formBuilder:', this.formBuilder);
     this.initChart();

  }



  metrics: MetricCard[] = [
    {
      title: 'DASHBOARD.NEED_COMPREHENSION',
      value: '0',
      status: 'need-comprehension',
      tone: 'red',
      icon: 'bi-person',
    },
    {
      title: 'DASHBOARD.APPROVED_BY_YOU',
      value: '0',
      status: 'approved-by-you',
      tone: 'green',
      icon: 'bi-check-circle',
    },
    {
      title: 'DASHBOARD.REJECTED_BY_YOU',
      value: '0',
      status: 'rejected-by-you',
      tone: 'blue',
      icon: 'bi-x-circle',
    },
    {
      title: 'DASHBOARD.NEED_APPROVE',
      value: '0',
      status: 'need-approve',
      tone: 'purple',
      icon: 'bi-person',
    },
  ];

  quickAccessItems: QuickAccessItem[] = [
    {
      id: 'request-info',
      title: 'DASHBOARD.REQUEST_INFO',
      icon: 'bi-file-earmark-person',
      tone: 'rose',
      route: '/dashboard/employee-requests',
    },
    {
      id: 'need-comprehension',
      title: 'DASHBOARD.NEED_COMPREHENSION',
      icon: 'bi-person-exclamation',
      tone: 'red',
      route: '/dashboard/employee-requests',
      status: 'need-comprehension',
    },
    {
      id: 'approved-by-you',
      title: 'DASHBOARD.APPROVED_BY_YOU',
      icon: 'bi-check-circle',
      tone: 'green',
      route: '/dashboard/employee-requests',
      status: 'approved-by-you',
    },
    {
      id: 'rejected-by-you',
      title: 'DASHBOARD.REJECTED_BY_YOU',
      icon: 'bi-x-circle',
      tone: 'blue',
      route: '/dashboard/employee-requests',
      status: 'rejected-by-you',
    },
    {
      id: 'need-approve',
      title: 'DASHBOARD.NEED_APPROVE',
      icon: 'bi-person-check',
      tone: 'purple',
      route: '/dashboard/employee-requests',
      status: 'need-approve',
    },
  ];

  acceptanceMetrics = [
    { label: 'DASHBOARD.ACCEPTED', value: 3, tone: 'accepted' },
    { label: 'DASHBOARD.REJECTED', value: 0, tone: 'rejected' },
    { label: 'DASHBOARD.PENDING', value: 0, tone: 'pending' },
  ];

  get totalRequestRate(): number {
    return this.acceptanceMetrics.reduce((total, item) => total + item.value, 0);
  }

  get acceptanceChartBackground(): string {
    const total = this.totalRequestRate;
    if (total === 0) {
      return 'conic-gradient(#e8edf4 0% 100%)';
    }

    const acceptedEnd = (this.acceptanceMetrics[0].value / total) * 100;
    const rejectedEnd = acceptedEnd + (this.acceptanceMetrics[1].value / total) * 100;
    return `conic-gradient(#e69a29 0% ${acceptedEnd}%, #c13c79 ${acceptedEnd}% ${rejectedEnd}%, #478ff2 ${rejectedEnd}% 100%)`;
  }

  openQuickAccess(item: QuickAccessItem): void {
    this.router.navigate([item.route], {
      queryParams: item.status ? { status: item.status } : undefined,
    });
  }

  openRequests(status: MetricCard['status']): void {
    this.router.navigate(['/dashboard/employee-requests'], {
      queryParams: { status },
    });
  }

  hourlyBars = [
    38, 26, 34, 47, 63, 82, 111, 88, 149, 103, 92, 117, 74, 65, 171, 153, 145, 137, 112, 168, 98,
    123, 161, 91, 27,
  ];
  serviceTrend = [26, 15, 20, 17, 24, 16, 18];
  statusBars = [
    { done: 25, running: 31, review: 21, rejected: 23 },
    { done: 26, running: 31, review: 20, rejected: 23 },
    { done: 27, running: 30, review: 20, rejected: 23 },
    { done: 28, running: 30, review: 19, rejected: 23 },
    { done: 29, running: 29, review: 19, rejected: 23 },
    { done: 29, running: 30, review: 18, rejected: 23 },
  ];

  popularTests = [
    { name: 'صورة دم كاملة (CBC)', value: 420, percent: '33.7%' },
    { name: 'سكر صائم (FBS)', value: 280, percent: '22.5%' },
    { name: 'تحليل بول كامل', value: 210, percent: '16.9%' },
    { name: 'دهون ثلاثية (Triglycerides)', value: 150, percent: '12.0%' },
    { name: 'هرمون الغدة الدرقية (TSH)', value: 100, percent: '8.0%' },
  ];

  branches = [
    {
      rank: 1,
      name: 'الرياض - العليا',
      orders: 142,
      time: '12 د',
      reject: '2.1%',
      revenue: '5,840',
    },
    { rank: 2, name: 'جدة - الروضة', orders: 342, time: '98', reject: '2.4%', revenue: '3,520' },
    { rank: 3, name: 'الدمام - الشاطئ', orders: 184, time: '46', reject: '2.8%', revenue: '1,980' },
    { rank: 4, name: 'مكة المكرمة', orders: 153, time: '36', reject: '2.0%', revenue: '1,560' },
  ];

  staff: StaffCard[] = [
    {
      name: 'محمد الحربي',
      role: 'فني مختبر',
      total: 78,
      change: -4,
      duration: 27,
      avatar: 'assets/avatar-2.png',
    },
    {
      name: 'نورة الشهري',
      role: 'ممرض',
      total: 96,
      change: 10,
      duration: 24,
      avatar: 'assets/avatar-1.png',
    },
    {
      name: 'أحمد العتيبي',
      role: 'فني مختبر',
      total: 112,
      change: 12,
      duration: 20,
      avatar: 'assets/avatar-2.png',
    },
    {
      name: 'سارة القحطاني',
      role: 'ممرض',
      total: 128,
      change: 18,
      duration: 22,
      avatar: 'assets/avatar-1.png',
    },
  ];

  resetFilters(): void {
    this.selectedBranch = 'كل الفروع';
    this.selectedEmployee = 'الكل';
    this.selectedService = 'الكل';
    this.startDate = '2024/05/01';
    this.endDate = '2024/05/31';
  }

  exportReport(type: 'pdf' | 'excel' | 'print' | 'schedule'): void {
    console.log(`Operational report action: ${type}`);
  }


  private initChart(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.translate.onLangChange
      .pipe(
        startWith(null),
        switchMap(() =>
          this.translate.get([
            'DASHBOARD.ACCEPTED',
            'DASHBOARD.REJECTED',
            'DASHBOARD.PENDING',
          ]),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((translations: Record<string, string>) => {
        this.data = {
          labels: [
            translations['DASHBOARD.ACCEPTED'],
            translations['DASHBOARD.REJECTED'],
            translations['DASHBOARD.PENDING'],
          ],
          datasets: [
            {
              data: this.acceptanceMetrics.map((item) => item.value),
              backgroundColor: ['#e69a29', '#c83d77', '#478ff2'],
              hoverBackgroundColor: ['#d78b1c', '#b9326d', '#347fe6'],
              borderColor: '#ffffff',
              borderWidth: 3,
              hoverOffset: 7,
              spacing: 2,
            },
          ],
        };
        this.options = {
          responsive: true,
          maintainAspectRatio: false,
          resizeDelay: 100,
          cutout: '72%',
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true,
              callbacks: {
                label: (context) => `${context.label}: ${context.formattedValue}`,
              },
            },
          },
          animation: { duration: 250 },
        };
        this.cd.markForCheck();
      });
  }


}
