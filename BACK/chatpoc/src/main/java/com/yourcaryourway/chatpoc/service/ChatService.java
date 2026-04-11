package com.yourcaryourway.chatpoc.service;

import com.yourcaryourway.chatpoc.model.Message;
import com.yourcaryourway.chatpoc.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ChatService {

    private final MessageRepository repository;

    public ChatService(MessageRepository repository) {
        this.repository = repository;
    }

    public Message saveMessage(Message message) {
        message.setTimestamp(LocalDateTime.now());
        return repository.save(message);
    }

    public List<Message> getAllMessages() {
        return repository.findAll();
    }
}