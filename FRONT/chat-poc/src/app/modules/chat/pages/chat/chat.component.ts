import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebSocketService } from '../../../../core/services/websocket.service';
import { Message } from '../../../../shared/models/message.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {

  constructor(private ws: WebSocketService) {}

  messages: Message[] = [];
  newMessage: string = '';

  userId = 'user-' + Math.random().toString(36).substring(2, 10);
  username = '';
  role: 'client' | 'support' = 'client';


  ngOnInit() {
    const name = prompt("Ton nom ?");
    const roleInput = prompt("Role ? client/support");

    this.username = name?.trim() ? name : 'Anonymous';
    this.role = roleInput === 'support' ? 'support' : 'client';

    this.ws.connect();

    this.ws.messages$.subscribe((msg: Message) => {
      if (!msg) return;

      const safeMsg: Message = {
        sender: msg.sender || 'Anonymous',
        content: msg.content || ''
      };

      this.messages.push(safeMsg);
    });
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    const msg = {
      sender: this.username + ' (' + this.role + ')',
      content: this.newMessage
    };
    this.ws.sendMessage(msg);
    this.newMessage = '';
  }
}