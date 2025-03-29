import { create } from 'zustand'; 
import { axiosInstance } from '../lib/axios.js';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

const BASE_URL = import.meta.env.MODE == "dev" ? "http://localhost:8080" : "/";

export const useAuthStore = create((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isCheckingAuth: false,
    isUpdatingProfile: false,
    onlineUsers: [],
    friends: [],
    socket: null,

    isCheckingAuth: true,
    checkAuth: async () => {
        set({ isCheckingAuth: true });

        try {
            const res = (await axiosInstance.get('/authenticate/verifyAuth')); 
            set({ authUser: res.data });
            get().connectSocket();
        } catch (err) {
            set({ authUser: null });
            console.error("Error checking auth: " + err);
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });

        try {
            const res = await axiosInstance.post('/authenticate/signup', data);
            toast.success("Account created successfully");
            set({ authUser: res.data });
            set({ isSigningUp: false });
            get().connectSocket();
        } catch (error) {
            toast.error(error.response.data.message);
            set({ isSigningUp: false });
        };
    },

    login: async (data) => {
        set({ isLoggingIn: true });
    
        try {
            const res = await axiosInstance.post('/authenticate/login', data, {
                headers: {
                    'Access-Control-Allow-Origin': '*'  // Allows all origins (for testing)
                }
            });
    
            toast.success("Logged in successfully");
            set({ authUser: res.data });
            get().connectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        } finally {
            set({ isLoggingIn: false });
        }
    },
    
    logout: async () => {
        try {
            await axiosInstance.post('/authenticate/logout');
            toast.success("Logged out successfully");
            set({ authUser: null });
            get().disconnectSocket();
        } catch (error) {
            toast.error(error.response.data.message); 
        } finally {
        };
    },

    connectSocket: async () => {
        const { authUser } = get();
        if (!authUser || get().socket?.connected) return; 
        const socket = io(BASE_URL, {
            query : {
                UserId: authUser.Id
            }
        });

        socket.connect();

        set({ socket: socket });

        socket.on('getOnlineUsers', (onlineUserIds) => {
            set({ onlineUsers: onlineUserIds });
        });

        socket.on('getOnlineFriends', (onlineFriends) => {

        });
    },

    disconnectSocket: async () => {
        const socket = get().socket;
        if (!socket || !socket.connected) return;
        socket.disconnect();
    },

    getFriends: async () => {
        try {
            const res = await axiosInstance.get('/friends/friends')
            set({ friends: res.data })
        } catch (err) {
            console.error("Error fetching friends: " + err)
        }
    },

    sendFriendRequest: async (username) => {
        try {
            await axiosInstance.post('/friends/friendRequest', { friendUsername: username });
            toast.success("Friend request sent successfully");
        } catch (err) {
            toast.error("Failed to send friend request");
        }
    },


    acceptFriendRequest: async (requesterId) => {
        try {
            await axiosInstance.post(`/friends/acceptFriendRequest`, { requesterId: requesterId });
            toast.success("Friend request accepted successfully");
            get().getFriends();
        } catch (err) {
            toast.error("Failed to accept friend request");
        }
    },
}));