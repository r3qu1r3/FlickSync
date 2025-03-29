import { useEffect, useState } from "react";
import ProfileContainer from "../containers/ProfileContainer";
import { useChatStore } from "../../store/useChatStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useContainerStore } from "../../store/useContainerStore";
import { UsersRound } from "lucide-react";

const Sidebar = () => {
    const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
    const { onlineUsers, connectSocket } = useAuthStore();
    const { currentContainer, setCurrentContainer } = useContainerStore();

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    return (
        <div className="h-full flex relative">
            {/* Chat Sidebar (Fixed Width) */}
            <div className="w-[300px] max-w-full z-10 bg-base-200 p-4 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <button
                        type="button"
                        onClick={() => setCurrentContainer("SocialContainer")}
                        className="btn flex w-full gap-2 text-sm font-medium rounded-lg bg-base-100 text-base-content justify-start"
                    >
                        <UsersRound className="w-5 h-5" />
                        Friends
                    </button>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <button
                            type="button"
                            onClick={() => setCurrentContainer("TorrentStreamerContainer")}
                            className="btn flex w-full gap-2 text-sm font-medium rounded-lg bg-base-100 text-base-content justify-start"
                        >
                            <UsersRound className="w-5 h-5" />
                            Torrent Streamer
                    </button>
                </div>
    
                <h2 className="text-lg text-base-content mb-4 font-bold">Chats</h2>
                <div className="flex-1 overflow-y-auto">
                    {isUsersLoading ? (
                        <ul className="space-y-2">
                            {[...Array(8)].map((_, index) => (
                                <li key={index} className="flex items-center gap-3 p-2 rounded-lg">
                                    <div className="skeleton w-12 h-12 rounded-full"></div>
                                    <div className="flex-1 min-w-0 space-y-2">
                                        <div className="skeleton h-4 w-24"></div>
                                        <div className="skeleton h-3 w-32"></div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <ul className="space-y-1">
                            {users.map((user) => (
                                <li
                                    key={user.Id}
                                    onClick={() => setSelectedUser(user)}
                                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition duration-200 ${
                                        selectedUser?.Id === user.Id
                                            ? "bg-primary text-white shadow-md"
                                            : "hover:bg-base-300"
                                    }`}
                                >
                                    <div className="relative w-12 h-12">
                                        <img
                                            src={user.avatar || "https://via.placeholder.com/80"}
                                            alt=""
                                            className="w-12 h-12 rounded-full border border-white bg-base-100 shadow-md"
                                        />
                                        <span
                                            className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-base-200 rounded-full ${
                                                onlineUsers.includes(user.Id) ? "bg-green-500" : "bg-gray-400"
                                            }`}
                                        ></span>
                                    </div>
    
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm truncate">{user.Username}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
    
                <ProfileContainer />
            </div>
        </div>
    );
    
};

export default Sidebar;
