package com.yourcaryourway.chatpoc.controller;

import com.yourcaryourway.chatpoc.model.Message;
import com.yourcaryourway.chatpoc.service.ChatService;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    private final ChatService service;

    public ChatController(ChatService service) {
        this.service = service;
    }

    @MessageMapping("/sendMessage")
    @SendTo("/topic/messages")
    public Message sendMessage(Message message) {
        return service.saveMessage(message);
    }
}