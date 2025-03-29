import { create } from 'zustand'; 

export const useContainerStore = create((set, get) => ({
    currentContainer: "NoSelectedChat",

    setCurrentContainer: (containerName) => {
        set({ currentContainer: containerName })
    }
}));