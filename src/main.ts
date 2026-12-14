import { bootstrapApplication } from '@angular/platform-browser';
import { GymComponent } from './app/gym/gym';

bootstrapApplication(GymComponent).catch((error: unknown) => console.error(error));
