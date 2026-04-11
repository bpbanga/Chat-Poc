package com.yourcaryourway.chatpoc.controller;

import com.yourcaryourway.chatpoc.model.Message;
import com.yourcaryourway.chatpoc.service.ChatService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/messages")
public class MessageController {

    private final ChatService service;

    public MessageController(ChatService service) {
        this.service = service;
    }

    @PostMapping
    public Message save(@RequestBody Message message) {
        return service.saveMessage(message);
    }

    @GetMapping
    public List<Message> getAll() {
        return service.getAllMessages();
    }
}