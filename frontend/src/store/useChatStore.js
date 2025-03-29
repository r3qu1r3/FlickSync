import { create } from 'zustand'; 
import toast from 'react-hot-toast'; 
import { axiosInstance } from '../lib/axios';
import { useAuthStore } from './useAuthStore';

export const useChatStore = create((set, get) => ({
    messages: [], 
    users: [],
    selectedUser: null, 
    isUsersLoading: false,
    isMessagesLoading: false,

    getUsers: async () => {
        set({ isUsersLoading: true });

        try {
            const res = await axiosInstance.get('/messages/users');
            set({ users: res.data });
        } catch (error) {
            toast.error('Failed to load users');
        } finally {
            set({ isUsersLoading: false });
        }
    },

    setSelectedUser: (id) => {
        set({ selectedUser: id });
    },

    sendMessage: async (messageData) => {
        const { selectedUser, messages } = get(); 
        try  {
            const res = await axiosInstance.post(`/messages/send-message/${selectedUser.Id}`, messageData);
            
            // Add the new message and sort from latest to earliest
            const updatedMessages = [...messages, res.data.message].sort((a, b) => new Date(a.Timestamp) - new Date(b.Timestamp));
            
            set({ messages: updatedMessages });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send message');
        } 
    },

    getMessages: async (userId) => {
        set({ isMessagesLoading: true });

        try {
            const res = await axiosInstance.get(`/messages/${userId}`);

            // Sort messages from latest to earliest
            const sortedMessages = res.data.sort((a, b) => new Date(a.Timestamp) - new Date(b.Timestamp));
            
            set({ messages: sortedMessages });
        } catch (error) {
            toast.error('Failed to load messages');
        } finally {
            set({ isMessagesLoading: false });
        }
    },

    subscribeToMessages: async () => {
        const { selectedUser } = get(); 
        if (!selectedUser) return; 

        const socket = useAuthStore.getState().socket; 

        socket.on('newMessage', (message) => {
            if (message.SenderId !== selectedUser.Id) return;
            const { messages } = get();
            const updatedMessages = [...messages, message].sort((a, b) => new Date(a.Timestamp) - new Date(b.Timestamp));
            
            set({ messages: updatedMessages });
        });
    },

    unsubscribeFromMessages: async () => {
        const socket = useAuthStore.getState().socket; 
        socket.off('newMessage');
    }
}));
