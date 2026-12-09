import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DataService } from '../../shared-module/dataService';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  imports: [TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header { currentLang = 'en';
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private dataService: DataService,
   private translate: TranslateService,
  ) {
    this.translate.addLangs(['en', 'ar']);
    const saved = dataService.getLocalStorageItem('lang');
    this.currentLang = saved === 'ar' ? 'ar' : 'en';
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ lang }) => {
        this.currentLang = lang === 'ar' ? 'ar' : 'en';
      });
  }

  changeLang(lang: 'en' | 'ar') {
    this.currentLang = lang;
    this.translate.use(lang);
    this.dataService.setLocalStorageItem('lang', lang);
  }
}
