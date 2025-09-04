import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, throwError } from 'rxjs';
import { AuthService } from '../AuthService/auth.service';
import { ServicesService } from '../services/services.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class HttpInterceptorsService {

  token: any;

  constructor(private authservice: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private serviceServices: ServicesService,
    private toaster: ToastrService) 
    { }


  check: any

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.token = this.authservice.getUserToken();
    if (this.token) {
      const tokenizedReq = req.clone({ headers: req.headers.set('Authorization', this.token) });
      return next.handle(tokenizedReq).pipe(
        catchError((res: HttpEvent<any>) => {
          this.check = res
          if (this.check.error.message == 'Token Expired'){
            localStorage.clear();
            this.router.navigate(['login']);
            this.toaster.error("Your Authorization Token Has Been Expired . Please Login again")
      }
      throw new Error();

    })
    );
  } screenTop
    return next.handle(req);
  }




}

