import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NbCheckboxModule, NbAlertModule, NbThemeModule, NbDatepickerModule } from '@nebular/theme';
import { NbSidebarModule, NbLayoutModule, NbButtonModule } from '@nebular/theme';
import { NbCardModule, NbContextMenuModule, NbInputModule, NbActionsModule, NbMenuModule } from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './login/login.component';
import { HTTP_INTERCEPTORS, HttpRequest, HttpClientModule } from '@angular/common/http';
import { HttpInterceptorsService } from './shared/InterceptorService/http-interceptors.service';
import { AuthGuard } from './shared/AuthGuard/auth.guard';
import { LoggedInAuthGuard } from './shared/loginGuard/logged-in-auth.guard';
import { AuthService } from './shared/AuthService/auth.service';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { NgxOtpInputModule } from "ngx-otp-input";
import { NgOtpInputModule } from 'ng-otp-input';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ValidateEqualModule } from 'ng-validate-equal';
import { NgApexchartsModule } from "ng-apexcharts";
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { DatePipe } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { AccordionModule } from 'primeng/accordion';     //accordion and accordion tab
import { EditorModule } from 'primeng/editor';
import { MatSelectModule } from '@angular/material/select';

interface NgxSpinnerConfig {
  type?: string;
}

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ForgotPasswordComponent,
    NewPasswordComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MatFormFieldModule,
    NbLayoutModule,
    NbSidebarModule.forRoot(),
    NbButtonModule,
    HttpClientModule,
    NbInputModule,
    NbActionsModule,
    NbMenuModule,
    BrowserAnimationsModule,
    NbThemeModule.forRoot({ name: 'default' }),
    NbEvaIconsModule,
    NbContextMenuModule,
    NbCardModule,
    NbCheckboxModule,
    NbAlertModule,
    MatInputModule,
    NgxOtpInputModule,
    NgOtpInputModule,
    ValidateEqualModule,
    NgApexchartsModule,
    ToastrModule.forRoot({
      preventDuplicates: true,
      timeOut: 5000
    }),
    NgSelectModule,
    NgxSpinnerModule,
    // NgxSpinnerModule.forRoot({ type: 'ball-scale-multiple' }),

    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,
    AccordionModule,
    EditorModule,
    NbDatepickerModule.forRoot(),
    MatSelectModule
  ],
  exports: [
    NgxSpinnerModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  providers: [AuthGuard, LoggedInAuthGuard, DatePipe,
    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorsService, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
