import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap';

import { NgbNavModule, NgbDropdownModule, NgbModalModule, NgbTooltipModule , NgbCollapseModule, NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FullCalendarModule } from '@fullcalendar/angular';
import { SimplebarAngularModule } from 'simplebar-angular';
import dayGridPlugin from '@fullcalendar/daygrid'; // a plugin
import interactionPlugin from '@fullcalendar/interaction'; // a plugin
import bootstrapPlugin from "@fullcalendar/bootstrap";
import { LightboxModule } from 'ngx-lightbox';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ScrollToModule } from '@nicky-lenaers/ngx-scroll-to';
import { SharedModule } from '../shared/shared.module';

import { WidgetModule } from '../shared/widget/widget.module';
import { UIModule } from '../shared/ui/ui.module';

import { VendorRoutingModule } from './vendor-routing.module';

import { DashboardsModule } from './dashboards/dashboards.module';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HomeComponent } from '../home/home.component';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { OfflineActivationComponent } from './offline-activation/offline-activation.component';
import { OnlineActivationComponent } from './online-activation/online-activation.component';
import { OnlineKeyComponent } from './online-key/online-key.component';
import { OfflineKeyComponent } from './offline-key/offline-key.component';


import { LayoutsModule } from '../vendor/layouts/layouts.module';
import { VendorProfileComponent } from './vendor-profile/vendor-profile.component';
import { AddCustomerComponent } from './add-customer/add-customer.component';

FullCalendarModule.registerPlugins([ // register FullCalendar plugins
  dayGridPlugin,
  interactionPlugin,
  bootstrapPlugin
]);

export function createTranslateLoader(http: HttpClient): any {
  return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    HomeComponent,
    OfflineActivationComponent,
    OnlineActivationComponent,
    OnlineKeyComponent,
    OfflineKeyComponent,
    VendorProfileComponent,
    AddCustomerComponent,

  ],
  imports: [
    LayoutsModule,
    CommonModule,
    FormsModule,
    NgbDropdownModule,
    NgbModalModule,
    NgbAlertModule,
    VendorRoutingModule,
    NgApexchartsModule,
    ReactiveFormsModule,
    DashboardsModule,
    HttpClientModule,
    UIModule,
    WidgetModule,
    FullCalendarModule,
    NgbNavModule,
    NgbTooltipModule,
    NgbCollapseModule,
    SimplebarAngularModule,
    LightboxModule,
    ScrollToModule.forRoot(),
    CarouselModule,
    SharedModule,
    NgbModule,

  ],
})
export class VendorModule { }
