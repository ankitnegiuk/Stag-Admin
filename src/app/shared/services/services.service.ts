import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  baseUrl: string = environment.baseUrl

  constructor(
    private httpClient: HttpClient,
  ) { }

  //********** Api Requests************

  getRequest(url: any) {
    return this.httpClient.get(this.baseUrl + url);
  }

  putRequest(url: any, data: any) {
    return this.httpClient.put(this.baseUrl + url, data)
  }

  postRequest(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }


  deleteRequest(url: any) {
    return this.httpClient.delete(this.baseUrl + url)
  }

  PutReqWithIdAndData(url: any, id: any, data: any) {
    return this.httpClient.put(this.baseUrl + url + id, data);
  }
  
  PostReqWithIdAndData(url: any, id: any, data: any) {
    return this.httpClient.post(this.baseUrl + url + id, data);
  }

  getReqWithId(url: any, id: any) {
    return this.httpClient.get(this.baseUrl + url + id);
  }


  UpdateCompatibility(url: any, id: any, data: any) {
    return this.httpClient.put(this.baseUrl + url + id, data);
  }

  DeleteOrder(url: any, id: any) {
    return this.httpClient.delete(this.baseUrl + url + id)

  }
  deleteAllCompatibility(url: any, id: any) {
    return this.httpClient.delete(this.baseUrl + url + id)
  }

  AddFaq(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data);
  }

  getFaqRequest(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data);
  }

  getSpecificFaq(url: any, id: any) {
    return this.httpClient.get(this.baseUrl + url + id);
  }

  UpdateFaq(url: any, data: any, id: any) {
    return this.httpClient.put(this.baseUrl + url + id, data);
  }

  deleteFaq(url: any, id: any) {
    return this.httpClient.delete(this.baseUrl + url + id);
  }

  GetUpgradeRequests(url: any, Data: any) {
    return this.httpClient.post(this.baseUrl + url, Data)
  }

  GetUpgradeSpecific(url: any, id: any) {
    return this.httpClient.get(this.baseUrl + url + id);
  }

  EditUpgradeReq(url: any, id: any, data: any) {
    return this.httpClient.put(this.baseUrl + url + id, data);
  }

  GetOrderRequests(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data);
  }
  GetOrderbyId(url: any, id: any) {
    return this.httpClient.get(this.baseUrl + url + id);
  }

  EditOrderReq(url: any, id: any, data: any) {
    return this.httpClient.put(this.baseUrl + url + id, data);
  }


  AddDeviceName(url: any, Data: any) {
    return this.httpClient.post(this.baseUrl + url, Data)
  }


  GetShippingPage(url: any) {
    return this.httpClient.get(this.baseUrl + url)
  }

  AddShippingDetails(url: any, Data: any) {
    return this.httpClient.post(this.baseUrl + url, Data)
  }

  GetImpersonalCards(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }

  GetListofOwners(url: any) {
    return this.httpClient.get(this.baseUrl + url)
  }

  OrderPlace(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }

  AddTermasCondtion(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }

  deleteAllUsers(url: any, id: any) {
    return this.httpClient.delete(this.baseUrl + url + id)
  }

  ResendActiveOtp(url: any, id: any, data: any) {
    return this.httpClient.put(this.baseUrl + url + id, data)
  }

}
