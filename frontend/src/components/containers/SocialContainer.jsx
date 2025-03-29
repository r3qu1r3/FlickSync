import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/useAuthStore.js';
import { useChatStore } from '../../store/useChatStore.js';
import { useContainerStore } from '../../store/useContainerStore.js';

const SocialContainer = () => {
    const { getFriends, friends, sendFriendRequest, authUser, acceptFriendRequest } = useAuthStore();
    const [activeFilter, setActiveFilter] = useState("All");
    const [newFriendUsername, setNewFriendUsername] = useState("");
    const [isAddingFriend, setIsAddingFriend] = useState(false);

    const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
    const { currentContainer, setCurrentContainer } = useContainerStore();

    useEffect(() =>{
        getFriends()
    }, [getFriends])

    const handleAddFriend = (e) => {
        e.preventDefault();
        
        if (!newFriendUsername.trim()) {
            return;
        }
        
        sendFriendRequest(newFriendUsername);
        
        setNewFriendUsername("");
        setIsAddingFriend(false);
    };

    return (
        <div className="flex flex-col h-full w-full p-10">

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg text-base-content font-bold">Friends</h2>
                <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => setIsAddingFriend(true)}
                >
                    Add Friend
                </button>
            </div>
            
            {/* Friend request modal - reimagined with personality */}
            {isAddingFriend && (
                <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-base-200 p-6 rounded-lg shadow-2xl w-full max-w-md borde relative overflow-hidden">
                        
                        <h3 className="text-lg font-bold mb-2 flex items-center">Connect with Friends</h3>
                        
                        <form onSubmit={handleAddFriend} className="relative z-10">
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-2 text-base-content/80">
                                    Who would you like to friend?
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="input input-bordered w-full pl-10 focus:ring-2 focus:ring-primary/50 transition-all duration-200"
                                        value={newFriendUsername}
                                        onChange={(e) => setNewFriendUsername(e.target.value)}
                                        placeholder="Enter username"
                                        autoFocus
                                    />
                                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50">
                                        @
                                    </div>
                            
                                </div>
                                
                            </div>
                            
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-2 items-center mt-8">
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-sm order-2 sm:order-1 w-full sm:w-auto"
                                    onClick={() => {
                                        setIsAddingFriend(false);
                                        setNewFriendUsername("");;
                                    }}
                                >
                                    Maybe Later
                                </button>
                                
                                <button 
                                    type="submit" 
                                    className="btn btn-primary order-1 sm:order-2 w-full sm:w-auto group relative overflow-hidden"
                                    disabled={!newFriendUsername.trim()}
                                >
                                    <span className="relative z-10 flex items-center">
                                        Send Friend Request
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </button>
                            </div>
                            
                            <div className="text-center mt-5 text-xs text-base-content/50">
                                You'll appear in their pending requests until they respond
                            </div>
                        </form>
                    </div>
                </div>
            )}

            
            <div className="grid grid-cols-3 w-full gap-2">
                {["All", "Online", "Pending"].map((filter) => (
                    <button
                        key={filter}
                        className={`btn btn-outline btn-sm w-full ${
                            activeFilter === filter ? "btn-active" : ""
                        }`}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
            </div>
            
            <div className="divider"></div>
            
            {/* Friend list with conditional rendering based on filter */}
            <ul className="space-y-2 overflow-y-auto flex-grow">
                {friends.map((friend) => (
                    <div>
                        <li
                            key={friend.Id}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-base-200 cursor-pointer"
                            onClick = { () => {
                                setSelectedUser(friend)
                                setCurrentContainer("ChatContainer")
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative w-10 h-10 rounded-full border border-primary flex items-center justify-center text-lg font-bold text-primary">
                                    <span>{friend.Username.substring(0, 2).toUpperCase()}</span>

                                    {/* {friend.FriendshipStatus === "online" && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border border-white"></div>
                                    )} */}

                                    {friend.FriendshipStatus === 0 && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-warning rounded-full border border-white"></div>
                                    )}
                                </div>

                                <p className="text-sm">{friend.Username}</p>
                            </div>


                            {
                                (friend.FriendshipStatus === 0 && authUser.Id != friend.RequestSenderId) ? (
                                    <div className="flex gap-1">
                                        <button onClick={() => { acceptFriendRequest(friend.Id) }} className="btn btn-xs btn-success">Accept</button>
                                        <button className="btn btn-xs btn-error">Decline</button>
                                    </div>
                                ) :
                                (friend.FriendshipStatus === 0 && authUser.Id == friend.RequestSenderId) && (
                                    <div className="badge badge-outline badge-warning">Pending</div>
                                )
                            }
                        </li>

                        <div className="divider"></div>
                    </div>
                ))}
                
                {friends.length === 0 && (
                    <div className="text-center py-6 text-base-content text-opacity-60">
                        {activeFilter === "Pending" 
                            ? "No pending friend requests" 
                            : activeFilter === "Online" 
                                ? "No friends online" 
                                : "No friends yet. Add some friends!"}
                    </div>
                )}
            </ul>
        </div>
    );
};

export default SocialContainer;