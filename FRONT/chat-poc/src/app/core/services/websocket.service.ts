import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WebSocketService {

  private client!: Client;
  private messagesSubject = new BehaviorSubject<any>(null);

  messages$ = this.messagesSubject.asObservable();

  connect() {
    this.client = new Client({
      brokerURL: 'ws://localhost:8081/chat',
      reconnectDelay: 5000
    });
    this.client.onConnect = () => {
      this.client.subscribe('/topic/messages', (msg: IMessage) => {
        this.messagesSubject.next(JSON.parse(msg.body));
      });
    };
    this.client.activate();
  }

  sendMessage(msg: any) {
    this.client.publish({
      destination: '/app/sendMessage',
      body: JSON.stringify(msg)
    });
  }
}