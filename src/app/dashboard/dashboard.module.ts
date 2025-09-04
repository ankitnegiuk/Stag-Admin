import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { NbCheckboxModule, NbAlertModule, NbDatepickerModule, } from '@nebular/theme';
import { NbSidebarModule, NbLayoutModule, NbButtonModule } from '@nebular/theme';
import { NbCardModule, NbContextMenuModule, NbInputModule, NbActionsModule, NbMenuModule } from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { NbMenuService, NbSidebarService, } from '@nebular/theme';
import { ChartsComponent } from './charts/charts.component';
import { UsersComponent } from './users/users.component';
import { ProductsComponent } from './products/products.component';
import { ProductsDetailsComponent } from './products/products-details/products-details.component';
import { CompatibilityListComponent } from './compatibility-list/compatibility-list.component';
import { AddCompatibilityListComponent } from './compatibility-list/add-compatibility-list/add-compatibility-list.component';
import { FaqComponent } from './faq/faq.component';
import { FaqListComponent } from './faq/faq-list/faq-list.component';
import { UpgradeRequestComponent } from './upgrade-request/upgrade-request.component';
import { OrdersComponent } from './orders/orders.component';
import { OrdersDetailsComponent } from './orders/orders-details/orders-details.component';
import { UpgradeRequestDetailsComponent } from './upgrade-request/upgrade-request-details/upgrade-request-details.component';
import { NbIconModule } from '@nebular/theme';
import { NgChartsModule } from 'ng2-charts';
import { NgApexchartsModule } from "ng-apexcharts";
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { NgxSpinnerModule } from 'ngx-spinner';
import { SettingsComponent } from './settings/settings.component';
import { AddOrdersComponent } from './orders/add-orders/add-orders.component';
import { OrderPdfComponent } from './orders/orders-details/order-pdf/order-pdf.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { BlogComponent } from './blog/blog.component';
import { BlogFormComponent } from './blog/blog-form/blog-form.component';
import { EditorModule } from 'primeng/editor';
import { UserFormComponent } from './users/user-form/user-form.component';
import { CouponsComponent } from './coupons/coupons.component';
import { CouponFormComponent } from './coupons/coupon-form/coupon-form.component';
import { MatSelectModule } from '@angular/material/select';


@NgModule({
  declarations: [
    DashboardComponent,
    ChartsComponent,
    UsersComponent,
    ProductsComponent,
    ProductsDetailsComponent,
    CompatibilityListComponent,
    AddCompatibilityListComponent,
    FaqComponent,
    FaqListComponent,
    UpgradeRequestComponent,
    OrdersComponent,
    OrdersDetailsComponent,
    UpgradeRequestDetailsComponent,
    SettingsComponent,
    AddOrdersComponent,
    OrderPdfComponent,
    BlogComponent,
    BlogFormComponent,
    UserFormComponent,
    CouponsComponent,
    CouponFormComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    NbCheckboxModule,
    NbAlertModule,
    NbSidebarModule,
    NbLayoutModule,
    NbButtonModule,
    NbCardModule,
    NbContextMenuModule,
    NbInputModule,
    NbActionsModule,
    NbMenuModule.forRoot(),
    NbEvaIconsModule,
    NbIconModule,
    NgChartsModule,
    NgApexchartsModule,
    MatMenuModule,
    MatButtonModule,
    ReactiveFormsModule,
    FormsModule,
    ToastrModule.forRoot(),
    NgxPaginationModule,
    Ng2SearchPipeModule,
    NgxSpinnerModule,
    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgSelectModule,
    EditorModule,
    NbDatepickerModule,
    MatSelectModule
  ],
  exports: [
    NgxSpinnerModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  providers: [NbMenuService, NbSidebarService,],

})
export class DashboardModule { }
