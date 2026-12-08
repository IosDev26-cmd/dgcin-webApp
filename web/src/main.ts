import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,withHashLocation,withInMemoryScrolling} from '@angular/router';
import {AppComponent} from './app/app';
import {HomeComponent} from './app/home';
import {ScoreComponent} from './app/score';
bootstrapApplication(AppComponent,{providers:[provideRouter([{path:'',component:HomeComponent},{path:'score',component:ScoreComponent},{path:'**',redirectTo:''}],withHashLocation(),withInMemoryScrolling({scrollPositionRestoration:'top',anchorScrolling:'enabled'}))]}).catch(console.error);
