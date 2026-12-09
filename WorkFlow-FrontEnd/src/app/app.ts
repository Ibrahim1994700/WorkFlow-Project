import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, HostListener, Inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { DataService } from './shared/shared-module/dataService';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(
    private dataService: DataService,
    private router: Router,
    private translate: TranslateService,
    private destroyRef: DestroyRef,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent): void {
    if (event.key === 'token' && event.newValue === null) {
      this.router.navigate(['/login']);
    }

    if (event.key === null) {
      this.router.navigate(['/login']);
    }
  }

  ngOnInit(): void {
    this.translate.addLangs(['en', 'ar']);
    const saved = this.dataService.getLocalStorageItem('lang');
    const browserLang = this.translate.getBrowserLang();
    const initial = saved === 'ar' || (!saved && browserLang === 'ar') ? 'ar' : 'en';
    this.dataService.setLocalStorageItem('lang', initial);
    this.translate.use(initial);
    this.applyLanguage(initial);
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ lang }) => this.applyLanguage(lang));
  }

  private applyLanguage(lang: string): void {
    const language = lang === 'ar' ? 'ar' : 'en';
    this.document.documentElement.lang = language;
    this.document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    this.dataService.setLocalStorageItem('lang', language);
  }
}
