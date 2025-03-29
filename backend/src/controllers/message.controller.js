import { textToIdHash } from '../lib/utils.lib.js';
import { io, getRecipientSocketId } from '../lib/socket.js';

import Message from '../models/message.model.js'
import User from '../models/user.model.js'

export const getSidebarUsers = async (req, res) => {
    try {
        const clientUser = new User(req.user.Username, req.user.Email);
        const recentConversations = await clientUser.getRecentConversations();

        if (!recentConversations) return res.status(400).json({ message: 'Seems a little lonely here.' });
    
        res.status(201).json(recentConversations);
    } catch (err) {
        console.error("Error fetching sidebar users: " + err);
        res.status(500).json({ message: "Internal Server Error." });
    };
};

export const getUserMessages = async (req, res) => {
    try {
        const { recipientId } = req.params;
        const senderId = req.user.Id;

        console.log(Message.getChannelId(senderId, recipientId))
        const messages = await Message.getMessagesFromChannelId(Message.getChannelId(senderId, recipientId));
        res.status(200).json(messages);
    } catch (err) {
        console.error("Error fetching user messages: " + err);
        res.status(500).json({ message: "Internal Server Error." });
    };
};

export const sendMessage = async (req, res) => {
    try {
        const { text, attachment } = req.body; 
        const { recipientId } = req.params;
        
        const recipientUser = await User.getUserFromId(recipientId);
        const senderUser = User.getSessionUser(req);
        const newMessage = new Message(senderUser, recipientUser, text, attachment);

        const messageSendResult = await newMessage.sendMessage();
        if (!messageSendResult) return res.status(400).json({ message: "Failed to send message." }) 

        // emit to recipients socket
        const recipientSocketId = getRecipientSocketId(recipientId);
        if (recipientSocketId) {
            io.to(recipientSocketId).emit('newMessage', newMessage.getMessageData());
        };

        res.status(201).json({ message: newMessage.getMessageData() });
    } catch (err) {
        console.error("Error sending message: " + err);
        res.status(500).json({ message: "Internal Server Error." });
    };
};