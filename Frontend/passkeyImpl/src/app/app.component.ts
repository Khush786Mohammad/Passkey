import { Component } from '@angular/core';
import { AppService } from './app.service';
import { FormsModule, NgModel } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

export function bufferDecode(value: string): ArrayBuffer {
  // Convert base64url → base64
  const base64 = value
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(value.length + (4 - value.length % 4) % 4, '=');

  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return buffer;
}

export function bufferEncode(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  userId = '1234';
  username = 'khush';

  constructor(private passkey: AppService) {}

  async createPassKey(){
    const option = await firstValueFrom(this.passkey.getRegisterOption()) as any;
    console.log(option);
    option.challenge = bufferDecode(option.challenge);
    option.user.id = bufferDecode(option.user.id);

    const credential = (await navigator.credentials.create({publicKey: option})) as PublicKeyCredential;

    const response = {
      id: credential.id,
      rawId: bufferEncode(credential.rawId),
      type: credential.type,
      response: {
        attestationObject: bufferEncode(
          (credential.response as AuthenticatorAttestationResponse).attestationObject
        ),
        clientDataJSON: bufferEncode(credential.response.clientDataJSON),
      },
    };
    await firstValueFrom(this.passkey.VerifyRegisterOption(response));
  }
}
