import { useState, useEffect } from 'react';
import { useContainerStore } from '../../store/useContainerStore.js';
import { useTorrentStore } from '../../store/useTorrentStore.js';
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize, Download, Users, Settings, Film } from 'lucide-react';

import VideoPlayer from '../widgets/VideoPlayer.jsx';
import MediaBrowser from '../widgets/MediaBrowser.jsx';

const TorrentStreamer = () => {
    const { 
        isBrowsingTorrents, 
        startBrowsingTorrents,
        searchedTorrents, 
        searchTorrents,
        isStreaming, 
        isTorrentLoading, 
        startSearchingTorrents,
        currentTorrentLink, 
        startStream,
    } = useTorrentStore();

    const onBrowseClick = (e) => {
        e.preventDefault();
        startBrowsingTorrents();
    };

    return (
        <div className="w-full h-full flex flex-col p-10">

            <h2 className="text-lg text-base-content font-bold">Torrent Streamer</h2>

            {/* Media Player */}
            <div className="h-[calc(100vh-130px)] w-full mt-5 rounded-lg overflow-y-scroll overflow-x-hidden bg-base-200">
                {
                    (!isStreaming && !isBrowsingTorrents) && (
                        <div className="h-full flex flex-col items-center justify-center text-center flex-grow">
                            <div className="w-28 h-28 rounded-full bg-primary/10 flex items-center justify-center mb-6 shadow-xl">
                                <Play className="h-14 w-14 text-primary" />
                            </div>
                            <h2 className="text-4xl font-bold text-primary mb-4">Ready to Stream</h2>
                            <p className="text-lg text-base-content/80 max-w-lg mb-6">
                                Paste a magnet link in the search bar above to start streaming content directly in your browser.
                            </p>
                            <div className="flex gap-4">
                                <button className="btn btn-primary btn-lg px-8 shadow-md" onClick={onBrowseClick}>
                                    Browse Library
                                </button>
                                <button className="btn btn-outline btn-lg px-8 shadow-md">
                                    Recent Torrents
                                </button>
                            </div>
                        </div>
                    ) ||

                    isStreaming && (
                        <div className="flex flex-col h-full overflow-y-auto">
                            <VideoPlayer magnetLink={currentTorrentLink} />
                        </div>
                    ) ||

                    isBrowsingTorrents && <MediaBrowser /> 
                }
            </div>
        </div>
    );
};

export default TorrentStreamer;
