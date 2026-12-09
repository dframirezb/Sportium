import type { Routes } from '@angular/router';

import { TABS } from './tabs.config';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      ...TABS.map((tab) => ({
        path: tab.id,
        data: { path: tab.path, label: tab.label },
        loadComponent: () => import('../web-view/web-view.page').then((m) => m.WebViewPage),
      })),
      {
        path: '',
        redirectTo: `/tabs/${TABS[0].id}`,
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: `/tabs/${TABS[0].id}`,
    pathMatch: 'full',
  },
];
