import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../AuthService/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoggedInAuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router){}

  canActivate():boolean {
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl('/dashboard');
      return false;
    }
    return true;   
    }
  
}
