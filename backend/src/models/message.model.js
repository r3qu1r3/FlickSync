import { textToIdHash } from "../lib/utils.lib.js";
import { databaseConnection } from "../database.db.js";

const INSERT_MESSAGE_QUERY = `INSERT INTO Messages (MessageId, SenderId, ReceiverId, SenderUsername, ReceiverUsername, ChannelId, Text, Attachment) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
const GET_MESSAGES_FROM_CHANNEL_QUERY = `SELECT * FROM Messages WHERE ChannelId = ?`

export default class Message {
    constructor(senderUser, recipientUser, messageContent, attachments) {
        const timeStamp = new Date(); 

        this.Id = textToIdHash(`${senderUser.Id}-${recipientUser.Id}-${messageContent}-${timeStamp}`); 
        this.ChannelId = textToIdHash(senderUser.Id, recipientUser.Id);
        this.MessageContent = messageContent;
        this.Attachments = attachments;
        this.Timestamp = timeStamp;
        this.Sender = senderUser; 
        this.Recipient = recipientUser;
    }

    async sendMessage() {
        const insertValues = [
            this.Id, 
            this.Sender.Id, 
            this.Recipient.Id,
            this.Sender.Username,
            this.Recipient.Username, 
            this.ChannelId, 
            this.MessageContent,
            this.Attachments, 
            this.Timestamp
        ]
        
        console.log(insertValues);

        return new Promise((resolve, reject) => {
            databaseConnection.query(INSERT_MESSAGE_QUERY, insertValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(this.Id);
            });
        })
    }

    getMessageData() {
        return {
            Id: this.Id,
            ChannelId: this.ChannelId,
            MessageContent: this.MessageContent,
            SenderUsername: this.Sender.Username,
            RecipientUsername: this.Recipient.Username,
            Attachments: this.Attachments,
            Content: this.MessageContent,
            Timestamp: this.Timestamp,
            SenderId: this.Sender.Id,
            RecipientId: this.Recipient.Id,
        };
    }
    
    static async getMessagesFromChannelId(channelId) {
        const selectValues = [ channelId ];

        return new Promise((resolve, reject) => {
            databaseConnection.query(GET_MESSAGES_FROM_CHANNEL_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(results);
            });
        })
    }

    static getChannelId(senderId, recipientId) {
        return textToIdHash(senderId + recipientId);
    }

}