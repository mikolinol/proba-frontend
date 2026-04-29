import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { enableProdMode } from '@angular/core';

enableProdMode();

bootstrapApplication(AppComponent, appConfig)
  .catch((err: any) => console.error(err));
