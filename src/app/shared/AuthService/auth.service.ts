import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  static token: any;
  constructor(private router: Router,) { }



  loggedin: any

  saveLoggedIn(data: any) {
    // console.log(data);
    return data
  }


  token = localStorage.getItem("Token");
  // token = sessionStorage.getItem("Token");

  isLoggedIn() {
    // console.log('loggedin', this.loggedin)
    const token = localStorage.getItem("Token");
    // const token = sessionStorage.getItem("Token");

    if (!token) {
      return false;
    } else {
      return true;

    }
  }
  public getUserToken() {
    const token = localStorage.getItem("Token");
    // const token = sessionStorage.getItem("Token");
    return token;
  }




}
