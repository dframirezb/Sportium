import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';

import { WebViewPage } from './web-view.page';

describe('WebViewPage', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [WebViewPage],
      providers: [
        provideIonicAngular(),
        { provide: ActivatedRoute, useValue: { snapshot: { data: { path: '/casino', label: 'Casino' } } } },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(WebViewPage);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
