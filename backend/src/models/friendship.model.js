import { databaseConnection } from "../database.db.js"
import User from '../models/user.model.js'

const SELECT_USER_FRIENDS_QUERY = `SELECT * FROM Friendships WHERE (RequesterId = ? OR ReceiverId = ?)`
const FRIEND_QUERY = `INSERT INTO Friendships (RequesterId, ReceiverId, FriendshipStatus) VALUES (?, ?, ?)` // 0: Pending, 1: Friends
const DOES_FRIENDSHIP_EXIST_QUERY = `SELECT * FROM Friendships WHERE (RequesterId = ? AND ReceiverId = ?)`
const UPDATE_FRIENDSHIP_QUERY = `UPDATE Friendships SET FriendshipStatus =? WHERE (RequesterId =? OR ReceiverId =?)`


export default class Friendship {
    constructor(requesterId, recipientUsername) {
        this.requesterId = requesterId;
        this.recipientUsername = recipientUsername;
    }

    static async getFriends(userId) {
        const selectValues = [ userId, userId ];

        return new Promise((resolve, reject) => {
            databaseConnection.query(SELECT_USER_FRIENDS_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(results);
            });
        })
    }

    static async getFriendship(ownerId, friendId) {
        const selectValues = [ ownerId, friendId ];

        return new Promise((resolve, reject) => {
            databaseConnection.query(DOES_FRIENDSHIP_EXIST_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                if (results.length === 0) return resolve(false)
                resolve(new Friendship(ownerId));
            });
        })
    }

    async sendRequest() {
        const friendUser = await User.getUserFromUsernameOrEmail(this.recipientUsername, this.recipientUsername);
        if (!friendUser) return false; 

        // check if friendship exists from user already 
        const friendshipExists = await Friendship.getFriendship(this.requesterId, friendUser.Id);
        if (friendshipExists) return false;

        // also check if the requester has a friend request being sent then just make make them friends 
        const requesterFriendshipExists = await Friendship.getFriendship(friendUser.Id, this.requesterId)

        if (requesterFriendshipExists) return this.updateFriendship(friendUser.Id, this.requesterId, 1);

        const insertValues = [ this.requesterId, friendUser.Id, 0 ] 
        
        return new Promise((resolve, reject) => {
            databaseConnection.query(FRIEND_QUERY, insertValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(true);
            });
        })
    }
    
    async updateFriendship(friendId, friendShipStatus) {
        const updateValues = [ friendShipStatus, this.requesterId, friendId ] 
        
        return new Promise((resolve, reject) => {
            databaseConnection.query(UPDATE_FRIENDSHIP_QUERY, updateValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(true);
            });
        })
    }
}