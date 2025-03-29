import crypto from 'crypto' 

const openActiveTokens = new Map();

export default class Token2fa {
    constructor(user, expiresDate) {
        let tokenValue = crypto.randomInt(10000000, 99999999); 

        // delete old tokens
        if (openActiveTokens.has(user.Id)) {
            openActiveTokens.delete(user.Id);
        }

        this.TokenValue = tokenValue; 
        this.CreationTime = new Date(this.TokenValue); 
        this.ExpireDate = expiresDate; 
        
        openActiveTokens.set(user.Id, this);
    }

    isTokenAlive() {
        return this.ExpireDate >= new Date();
    }

    static getActiveToken(userId) {
        return openActiveTokens.get(userId);
    }

    static isTokenValid(userId, tokenValue) {
        const activeToken = openActiveTokens.get(userId);
        if (!activeToken) return false 

        const isTokenValid = activeToken.TokenValue === tokenValue 
        if (!isTokenValid || !activeToken.isTokenAlive()) {
            openActiveTokens.delete(userId);
            return false
        }

        return true
    }
}