import { create } from 'zustand'
import { axiosInstance } from '../lib/axios.js';
import { toast } from 'react-hot-toast'

export const useTorrentStore = create((set, get) => ({
    isStreaming: false, 
    isTorrentLoading: false, 

    currentTorrentLink: null,
    currentTorrentData: {},

    isSearchingTorrents: false,
    isBrowsingTorrents: false,
    searchedTorrents: [ ],

    searchTorrents: async (title, category) => {
        set({isSearchingTorrents: true});

        try {
            const res = await axiosInstance.get(`/stream/searchTorrents?title=${title}&category=${category || 'Movies'}`);
            set({ searchedTorrents: res.data });
            set({ isSearchingTorrents: false });
        } catch (error) {
            toast.error('Error searching for torrents');
        }
    },

    startStream: async (torrentData) => {
        set({ isTorrentLoading: false });
        set({ currentTorrentData: torrentData });

        try {
            const res = await axiosInstance.post('/stream/getMagnetLink', torrentData);
            set({ currentTorrentLink: res.data.magnetLink });
        } catch (error) {
            toast.error('Failed to get magnet link');
            return 
        }

        set({ isStreaming: true });
        set({ isSearchingTorrents: false })
        toast.success('Stream started succesfully');
    },

    stopStream: () => {
        set({ isStreaming: false });
    },

    startBrowsingTorrents: () => {
        set({ isBrowsingTorrents: true });
    }
}))