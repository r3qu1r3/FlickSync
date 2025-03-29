CREATE DATABASE chatapp; 

USE chatapp;

CREATE TABLE Users (
    Id CHAR(32) PRIMARY KEY UNIQUE NOT NULL,
    Email VARCHAR(255) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Username VARCHAR(100) UNIQUE NOT NULL,
    ProfilePicture VARCHAR(255)
);

CREATE TABLE Messages (
    MessageId CHAR(36) PRIMARY KEY UNIQUE NOT NULL,
    SenderId CHAR(36) NOT NULL,
    ReceiverId CHAR(36) NOT NULL,
    SenderUsername CHAR(36) NOT NULL,
    ReceiverUsername CHAR(36) NOT NULL,
    ChannelId CHAR(36) NOT NULL,
    Text TEXT NOT NULL,
    Attachment VARCHAR(255) NULL,
    Timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Friendships (
    RequesterId CHAR(36) NOT NULL,
    ReceiverId CHAR(36) NOT NULL,
    FriendshipStatus INT NOT NULL, 
    PRIMARY KEY (RequesterId, ReceiverId),
    FOREIGN KEY (RequesterId) REFERENCES Users(Id),
    FOREIGN KEY (ReceiverId) REFERENCES Users(Id)
);





DROP TABLE Friendships;
DROP TABLE Users;