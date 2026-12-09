import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

type RequestStatus = 'need-comprehension' | 'approved-by-you' | 'rejected-by-you' | 'need-approve';

const requestStatuses: Record<RequestStatus, { titleKey: string; icon: string; tone: string }> = {
  'need-comprehension': {
    titleKey: 'DASHBOARD.NEED_COMPREHENSION',
    icon: 'bi-person',
    tone: 'red',
  },
  'approved-by-you': {
    titleKey: 'DASHBOARD.APPROVED_BY_YOU',
    icon: 'bi-check-circle',
    tone: 'green',
  },
  'rejected-by-you': {
    titleKey: 'DASHBOARD.REJECTED_BY_YOU',
    icon: 'bi-x-circle',
    tone: 'blue',
  },
  'need-approve': {
    titleKey: 'DASHBOARD.NEED_APPROVE',
    icon: 'bi-person',
    tone: 'purple',
  },
};

function isRequestStatus(value: string | null): value is RequestStatus {
  return value === 'need-comprehension'
    || value === 'approved-by-you'
    || value === 'rejected-by-you'
    || value === 'need-approve';
}

@Component({
  selector: 'app-employee-requests',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './employee-requests.html',
  styleUrl: './employee-requests.css',
})
export class EmployeeRequestsComponent implements OnInit {
  titleKey = 'EMPLOYEE_REQUESTS.TITLE';
  statusIcon = 'bi-inbox';
  statusTone = 'blue';

  constructor(
    private route: ActivatedRoute,
    private destroyRef: DestroyRef,
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const status = params.get('status');
        const details = isRequestStatus(status) ? requestStatuses[status] : null;
        this.titleKey = details?.titleKey ?? 'EMPLOYEE_REQUESTS.TITLE';
        this.statusIcon = details?.icon ?? 'bi-inbox';
        this.statusTone = details?.tone ?? 'blue';
      });
  }
}
