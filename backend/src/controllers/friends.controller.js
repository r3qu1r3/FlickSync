import User from '../models/user.model.js'
import Friendship from '../models/friendship.model.js';

export const sendFriendRequest = async (req, res) => {
    try {
        const { friendUsername } = req.body; 
        const clientUser = new User(req.user.Username, req.user.Email)

        const newFriendship = new Friendship(clientUser.Id, friendUsername);
        const friendShipResult = await newFriendship.sendRequest()

        if (friendShipResult != true) return res.status(400).json({ message: "Failed to send friend request"})
        
        res.status(200).json({ message: "Friend request sent successfully" });
    } catch (err) {
        console.error("Error sending friend request: " + err);
        res.status(500).json({ message: "Internal Server Error." });
    };
}

export const acceptFriendRequest = async (req, res) => {
    try {
        const { requesterId } = req.body; 
        const acceptFriendship = await Friendship.getFriendship(requesterId, req.user.Id);
        if (!acceptFriendship || acceptFriendship.RequesterId == req.user.Id) return res.status(404).json({ message: "Not possible" }); // ensure you can just force accept your request

        const friendshipResult = await acceptFriendship.updateFriendship(requesterId, 1)
        if (!friendshipResult) return res.status(400).json({ message: "Failed to accept friend request"})

        res.status(200).json({ message: "Friend request accepted successfully" });
    } catch (err) {
        console.error("Error accepting friend request: " + err)
        res.status(500).json({ message: "Internal Server Error." })
    }
}
    

export const getFriends = async (req, res) => {
    try {
        const clientUser = new User(req.user.Username, req.user.Email)
        const userFriendShips = await Friendship.getFriends(req.user.Id)
        const friends = []

        // sort friendships so that your own id isnt in the list and get that user data 
        for (const friendShip of userFriendShips) {
            const friendId = friendShip.RequesterId == req.user.Id ? friendShip.ReceiverId : friendShip.RequesterId
            const friend = await User.getUserFromId(friendId)
            if (!friend) continue; // if friend does not exist in the database, skip it

            friends.push({ 
                Username: friend.Username, 
                Id: friend.Id,
                FriendshipStatus: friendShip.FriendshipStatus,
                RequestSenderId: friendShip.RequesterId
            })
        }
        
        res.status(200).json(friends);
    } catch (err) {
        console.error("Error fetching friends: " + err);
        res.status(500).json({ message: "Internal Server Error." });
    };
}