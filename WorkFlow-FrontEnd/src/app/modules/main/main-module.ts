import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing-module';
import { MainComponent } from './main-component';
import { Header } from '../../shared/Components/header/header';
import { Footer } from '../../shared/Components/footer/footer';

@NgModule({
  declarations: [MainComponent],
  imports: [CommonModule, MainRoutingModule, Header, Footer],
})
export class MainModule {}
