import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { base64URLToBuffer, bufferToBase64URL } from './webauthn.util';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  private API = 'http://localhost:3000';
  constructor(private http: HttpClient) {}

  getRegisterOption(){
    const username = "khush";
    return this.http.post('http://localhost:3000/register/start',{username: username});
  }

  VerifyRegisterOption(res: any){
    return this.http.post('http://localhost:3000/register/finish',res);
  }
}
