import { bootstrapApplication } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import { App } from './app/app';
import { config } from './app/app.config.server';

export default async function bootstrap() {
  return renderApplication(() => bootstrapApplication(App, config), {
    document: '<app-root></app-root>', // HTML base do servidor
    url: '/', // URL inicial, pode ser dinâmica
    platformProviders: [],
  });
}