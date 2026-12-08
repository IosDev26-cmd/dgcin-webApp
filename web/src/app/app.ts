import {Component,signal,afterNextRender,DestroyRef,inject} from '@angular/core';
import {RouterOutlet,RouterLink,Router} from '@angular/router';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink],template:`
@if(splash()){
 <div class="splash" role="status" aria-label="Loading DgCin"><div class="splash-glow"></div><div class="splash-mark"><div class="splash-orbit"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ringColor"><stop stop-color="#77baff"/><stop offset="1" stop-color="#8bc340"/></linearGradient></defs><circle cx="50" cy="50" r="47" class="ring-track"/><circle cx="50" cy="50" r="47" class="ring-fill"/></svg></div><div class="splash-logo"><img src="assets/dgcin-logo.png" alt="DgCin Digital Credit Information"></div></div><p>Your digital trust starts here</p><span class="splash-progress"></span></div>
}
<div [inert]="splash()" class="app-shell">
 <a class="skip" href="" (click)="skip($event)">Skip to content</a><header class="site-header"><a routerLink="/" aria-label="DgCin Home"><img class="brand" src="assets/dgcin-logo.png" alt="DgCin Digital Credit Information"></a><nav class="desktop-nav" aria-label="Main navigation"><a routerLink="/">Home</a><a routerLink="/" fragment="about">About Us</a><a routerLink="/" fragment="bands">Score Bands</a><a routerLink="/" fragment="how">How It Works</a><a routerLink="/" fragment="parameters">Parameters</a><a routerLink="/" fragment="applications">Applications</a><a routerLink="/" fragment="platforms">Platforms</a></nav><a class="button header-cta" routerLink="/score">Check Your Score <span>↗</span></a><button class="menu-toggle" (click)="menu.set(!menu())" aria-label="Toggle navigation" [attr.aria-expanded]="menu()">☰</button></header>
 @if(menu()){<nav class="mobile-nav" aria-label="Mobile navigation"><a routerLink="/" (click)="menu.set(false)">Home</a><a routerLink="/" fragment="bands" (click)="menu.set(false)">Score Bands</a><a routerLink="/" fragment="parameters" (click)="menu.set(false)">Parameters</a><a routerLink="/" fragment="platforms" (click)="menu.set(false)">Platforms</a><a routerLink="/score" (click)="menu.set(false)">Check Your Score →</a></nav>}
 <main id="main" tabindex="-1"><router-outlet/></main><footer class="site-footer"><img src="assets/dgcin-logo.png" alt="DgCin"><p>Digital conduct. Clearer trust.</p><span>Illustrative demo · Proposed scoring methodology v1.2</span></footer>
</div>`})
export class AppComponent{
 skip(event:Event){event.preventDefault();document.getElementById('main')?.focus();}
 splash=signal(true);menu=signal(false);private destroy=inject(DestroyRef);
 constructor(){afterNextRender(()=>{const t=setTimeout(()=>this.splash.set(false),2800);this.destroy.onDestroy(()=>clearTimeout(t));});}
}
