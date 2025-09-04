import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChartsComponent } from './charts/charts.component';
import { AddCompatibilityListComponent } from './compatibility-list/add-compatibility-list/add-compatibility-list.component';
import { CompatibilityListComponent } from './compatibility-list/compatibility-list.component';
import { DashboardComponent } from './dashboard.component';
import { FaqListComponent } from './faq/faq-list/faq-list.component';
import { FaqComponent } from './faq/faq.component';
import { AddOrdersComponent } from './orders/add-orders/add-orders.component';
import { OrdersDetailsComponent } from './orders/orders-details/orders-details.component';
import { OrdersComponent } from './orders/orders.component';
import { ProductsDetailsComponent } from './products/products-details/products-details.component';
import { ProductsComponent } from './products/products.component';
import { SettingsComponent } from './settings/settings.component';
import { UpgradeRequestDetailsComponent } from './upgrade-request/upgrade-request-details/upgrade-request-details.component';
import { UpgradeRequestComponent } from './upgrade-request/upgrade-request.component';
import { UsersComponent } from './users/users.component';
import { BlogComponent } from './blog/blog.component';
import { BlogFormComponent } from './blog/blog-form/blog-form.component';
import { UserFormComponent } from './users/user-form/user-form.component';
import { CouponsComponent } from './coupons/coupons.component';
import { CouponFormComponent } from './coupons/coupon-form/coupon-form.component';

const routes: Routes = [

  {
    path: '', component: DashboardComponent,
    children: [
      { path: '', component: ChartsComponent, pathMatch: 'full' },
      { path: 'users', component: UsersComponent },
      { path: 'user-form', component: UserFormComponent },
      { path: 'user-form/:id', component: UserFormComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'product-form', component: ProductsDetailsComponent },
      { path: 'product-form/:id', component: ProductsDetailsComponent },
      { path: 'compatibility-List', component: CompatibilityListComponent },
      { path: 'compatibility-form', component: AddCompatibilityListComponent },
      { path: 'compatibility-form/:id', component: AddCompatibilityListComponent },
      { path: 'faq', component: FaqComponent },
      { path: 'faq-form', component: FaqListComponent },
      { path: 'faq-form/:id', component: FaqListComponent },
      { path: 'blog', component: BlogComponent },
      { path: 'blog-form', component: BlogFormComponent },
      { path: 'blog-form/:id', component: BlogFormComponent },
      { path: 'upgrade-request', component: UpgradeRequestComponent },
      { path: 'upgrade-request/:id', component: UpgradeRequestDetailsComponent },
      { path: 'orders', component: OrdersComponent },
      { path: 'orders-details', component: OrdersDetailsComponent },
      { path: 'add-orders', component: AddOrdersComponent },
      { path: 'orders-details/:id', component: OrdersDetailsComponent },
      { path: 'coupons', component: CouponsComponent },
      { path: 'coupon-form', component: CouponFormComponent },
      { path: 'coupon-form/:id', component: CouponFormComponent },
      { path: 'settings', component: SettingsComponent },
    ]
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
