import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, HostBinding, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
interface MenuItem {
  label: string;
  icon: string;
  routerLink: string;
}
@Component({
  selector: 'app-side-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css',
})
export class SideBar implements OnInit {
  isCollapsed = false;
  isMobileView = false;
  isMobileOpen = false;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  @HostBinding('class.sidebar-collapsed')
  get collapsedClass(): boolean {
    return this.isCollapsed && !this.isMobileView;
  }

  @HostBinding('class.sidebar-mobile-open')
  get mobileOpenClass(): boolean {
    return this.isMobileOpen && this.isMobileView;
  }

  ngOnInit(): void {
    this.updateViewport();
  }

  @HostListener('window:resize')
  updateViewport(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.isMobileView = window.matchMedia('(max-width: 760px)').matches;
    if (!this.isMobileView) {
      this.isMobileOpen = false;
    }
  }

  toggleSidebar(): void {
    if (this.isMobileView) {
      this.isMobileOpen = !this.isMobileOpen;
      return;
    }

    this.isCollapsed = !this.isCollapsed;
  }

  closeMobileMenu(): void {
    if (this.isMobileView) {
      this.isMobileOpen = false;
    }
  }

  menuItems: MenuItem[] = [
    { label: 'SIDEBAR.DASHBOARD', icon: 'bi-house-door', routerLink: '/dashboard/home' },
    {
      label: 'SIDEBAR.EMPLOYEE_REQUESTS',
      icon: 'bi-file-earmark-text',
      routerLink: '/dashboard/employee-requests',
    },
    { label: 'SIDEBAR.APPROVALS', icon: 'bi-check-circle', routerLink: '/dashboard/approvals' },
    { label: 'SIDEBAR.SALARY_SLIP', icon: 'bi-receipt', routerLink: '/dashboard/salary-slip' },
    { label: 'SIDEBAR.REQUESTS', icon: 'bi-card-list', routerLink: '/dashboard/requests' },
    {
      label: 'SIDEBAR.EMPLOYEE_INFORMATION',
      icon: 'bi-person',
      routerLink: '/dashboard/employee-information',
    },
    { label: 'SIDEBAR.LOGOUT', icon: 'bi-box-arrow-right', routerLink: '/login' },
  ];
}
