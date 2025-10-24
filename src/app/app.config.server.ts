import { ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes'; // Ajuste conforme o nome do seu arquivo de rotas

export const config: ApplicationConfig = {
  providers: [
    provideServerRendering(), // Necessário para SSR
    provideRouter(routes), // Inclua suas rotas
    // Outros providers, se necessário
  ],
};