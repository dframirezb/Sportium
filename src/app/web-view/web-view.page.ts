import { Component, ElementRef, HostListener, inject, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InAppBrowser, ToolBarType } from '@capgo/capacitor-inappbrowser';
import { IonButton, IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular';

import { buildSportiumUrl } from '../sportium-url';

@Component({
  selector: 'app-web-view',
  templateUrl: 'web-view.page.html',
  styleUrls: ['web-view.page.scss'],
  imports: [IonContent, IonButton, IonButtons, IonHeader, IonMenuButton, IonToolbar, IonTitle],
})
export class WebViewPage {
  private readonly content = viewChild.required(IonContent, { read: ElementRef });
  private readonly data = inject(ActivatedRoute).snapshot.data;
  private readonly url = buildSportiumUrl(this.data['path']);

  public readonly title: string = this.data['label'];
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
    document.documentElement.classList.add('web-view-behind');
    await InAppBrowser.sendToBack().catch(() => undefined);
  }

  @HostListener('document:ionWillClose', ['$event'])
  async onMenuWillClose(event: Event): Promise<void> {
    if (this.isOpen && (event.target as HTMLElement).tagName === 'ION-MENU') {
      await InAppBrowser.bringToFront().catch(() => undefined);
      document.documentElement.classList.remove('web-view-behind');
    }
  }

  public async open(): Promise<void> {
    this.hasError = false;
    try {
      await InAppBrowser.openWebView({ url: this.url, toolbarType: ToolBarType.BLANK, ...this.dimensions() });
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
