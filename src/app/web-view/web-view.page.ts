import { Component, ElementRef, HostListener, inject, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InAppBrowser, ToolBarType } from '@capgo/capacitor-inappbrowser';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  ModalController,
} from '@ionic/angular';

import { LoginComponent } from '../login/login.modal';
import { buildSportiumUrl } from '../sportium-url';

@Component({
  selector: 'app-web-view',
  templateUrl: 'web-view.page.html',
  styleUrls: ['web-view.page.scss'],
  imports: [IonContent, IonButton, IonButtons, IonHeader, IonMenuButton, IonToolbar, IonTitle],
})
export class WebViewPage {
  private readonly content = viewChild.required(IonContent, { read: ElementRef });
  private readonly modalController = inject(ModalController);
  private readonly data = inject(ActivatedRoute).snapshot.data;
  private readonly url = buildSportiumUrl(this.data['path']);

  public hasError = false;
  private isOpen = false;

  ionViewDidEnter(): void {
    void this.open();
  }

  ionViewWillLeave(): void {
    this.isOpen = false;
    void InAppBrowser.close().catch(() => undefined);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.isOpen) {
      void InAppBrowser.updateDimensions(this.dimensions()).catch(() => undefined);
    }
  }

  // The native webview is drawn above the Ionic layer, so while the menu is open it is sent behind a transparent Ionic layer.
  @HostListener('document:ionWillOpen', ['$event'])
  async onMenuWillOpen(event: Event): Promise<void> {
    if (!this.isOpen || (event.target as HTMLElement).tagName !== 'ION-MENU') {
      return;
    }
    await this.sendBehind();
  }

  @HostListener('document:ionWillClose', ['$event'])
  async onMenuWillClose(event: Event): Promise<void> {
    if (this.isOpen && (event.target as HTMLElement).tagName === 'ION-MENU') {
      await this.bringFront();
    }
  }

  public async goHome(): Promise<void> {
    await InAppBrowser.setUrl({ url: buildSportiumUrl('/') }).catch(() => undefined);
  }

  public async openLogin(): Promise<void> {
    await this.sendBehind();
    const modal = await this.modalController.create({ component: LoginComponent, cssClass: 'login-modal' });
    await modal.present();
    const { role } = await modal.onWillDismiss();
    await this.bringFront();
    if (role === 'register') {
      await this.openRegister();
    }
  }

  public async openRegister(): Promise<void> {
    await InAppBrowser.setUrl({ url: buildSportiumUrl('/registro') }).catch(() => undefined);
  }

  private async sendBehind(): Promise<void> {
    document.documentElement.classList.add('web-view-behind');
    await InAppBrowser.sendToBack().catch(() => undefined);
  }

  private async bringFront(): Promise<void> {
    await InAppBrowser.bringToFront().catch(() => undefined);
    document.documentElement.classList.remove('web-view-behind');
  }

  public async open(): Promise<void> {
    this.hasError = false;
    try {
      await InAppBrowser.openWebView({
        url: this.url,
        toolbarType: ToolBarType.BLANK,
        // The webview is already placed below the Ionic header; without this Android adds the status bar height again.
        enabledSafeTopMargin: false,
        ...this.dimensions(),
      });
      this.isOpen = true;
    } catch {
      this.hasError = true;
    }
  }

  // The native webview is a layer above the app, so it must be placed exactly over ion-content.
  private dimensions() {
    const rect = this.content().nativeElement.getBoundingClientRect();
    return {
      x: Math.round(rect.x),
      y: Math.round(rect.y),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    };
  }
}
