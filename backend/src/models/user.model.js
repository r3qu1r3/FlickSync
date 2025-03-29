import { databaseConnection } from '../database.db.js'
import { textToIdHash, generateWebToken } from '../lib/utils.lib.js'

const INSERT_USER_QUERY = `INSERT INTO Users (Id, Email, Username, Password) VALUES (?, ?, ?, ?)`;
const SELECT_USER_FROM_USERNAME_QUERY = `SELECT * FROM Users WHERE Username = ?`;
const SELECT_USER_FROM_USERNAME_OR_EMAIL_QUERY = `SELECT * FROM Users WHERE Username = ? OR Email = ?`
const SELECT_USER_FROM_ID_QUERY = `SELECT * FROM Users WHERE Id = ?`;
const GET_RECENT_CONVERSATIONS_QUERY = `SELECT SenderId, ReceiverId, MAX(Timestamp) AS LastMessageTimestamp FROM Messages WHERE SenderId = ? OR ReceiverId = ? GROUP BY SenderId, ReceiverId ORDER BY LastMessageTimestamp DESC LIMIT 10;`;

const DEFAULT_FRIEND_LOAD_COUNT = 10;

export default class User {
    constructor(username, email, hashedPassword=null) {
        this.Username = username;
        this.Email = email;
        this.Password = hashedPassword;
        this.Id = textToIdHash(username); 
    }

    // Private Methods 
    // @registerToDatabase 
    // @setCookies 
    // @getSessionProfile 


    async registerToDatabase() {
        const insertValues = [ this.Id, this.Email, this.Username, this.Password ]

        return new Promise((resolve, reject) => {
            databaseConnection.query(INSERT_USER_QUERY, insertValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(results.insertId);
            });
        })
    }

    setCookies(res) {
        generateWebToken(this.Id, res)
    }

    getSessionProfile() {
        return {
            Id: this.Id,
            Username: this.Username,
            Email: this.Email
        }
    }
    
    async getRecentConversations() {
        const selectValues = [ this.Id, this.Id ]

        return new Promise((resolve, reject) => {
            databaseConnection.query(GET_RECENT_CONVERSATIONS_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                resolve(results);
            });
        })
    }



    // Public Methods 
    // @getUserFromId 
    // @getUserFromUsernameOrEmail


    static async getUserFromId(id) {
        const selectValues = [ id ]

        return new Promise((resolve, reject) => {
            databaseConnection.query(SELECT_USER_FROM_ID_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                if (results.length === 0) return resolve(null);

                const data = results[0];
                const newUser = new User(data.Username, data.Email, data.Password);
                resolve(newUser);
            });
        })
    }

    static async getUserFromUsernameOrEmail(username, email) {
        const selectValues = [ username, email ]

        return new Promise((resolve, reject) => {
            databaseConnection.query(SELECT_USER_FROM_USERNAME_OR_EMAIL_QUERY, selectValues, (err, results) => {
                if (err) return reject(`Database Error: ${err.message}`);
                if (results.length === 0) return resolve(null);

                const data = results[0];
                const newUser = new User(data.Username, data.Email, data.Password);
                resolve(newUser);
            });
        })
    }

    static getSessionUser(req) {
        return new User(req.user.Username, req.user.Email)
    }

    static async getFriends() {

    }


}