import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../AuthService/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor( private router: Router, private authservice: AuthService) { }
  canActivate(): boolean {
    if (!this.authservice.isLoggedIn()) {
      this.router.navigateByUrl('/login');
      return false;
    }
    return true;

  }



}






// if(localStorage.getItem('apidata')===""){
//   this.router.navigateByUrl('/login');
//   return false;
// }else
//   return true;

// }