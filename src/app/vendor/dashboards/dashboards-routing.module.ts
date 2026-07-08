import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DefaultComponent } from './default/default.component';
import { ResetPasswordComponent } from '../reset-password/reset-password.component';
import { OfflineActivationComponent } from '../offline-activation/offline-activation.component';
import { OnlineActivationComponent } from '../online-activation/online-activation.component';
import { OfflineKeyComponent } from '../offline-key/offline-key.component';
import { OnlineKeyComponent } from '../online-key/online-key.component';
import { VendorProfileComponent } from '../vendor-profile/vendor-profile.component';
import { AddCustomerComponent } from '../add-customer/add-customer.component';

const routes: Routes = [
    {
        path: 'dashboard',
        component: DefaultComponent
    },
    {
        path: 'reset-password',
        component: ResetPasswordComponent
    },
    {
        path: 'offline-activation',
        component: OfflineActivationComponent
    },
    {
        path: 'online-activation',
        component: OnlineActivationComponent
    },
    {
        path: 'offline-key',
        component: OfflineKeyComponent
    },
    {
        path: 'online-key',
        component: OnlineKeyComponent
    },
    {
        path: 'profile',
        component: VendorProfileComponent
    },
    {
        path: 'add-customer',
        component: AddCustomerComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DashboardsRoutingModule {}
