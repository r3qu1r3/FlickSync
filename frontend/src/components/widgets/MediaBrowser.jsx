import { useEffect, useState } from 'react' 
import { useTorrentStore } from '../../store/useTorrentStore.js'
import { Heart, Clock } from 'lucide-react'

const MediaBrowser = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');

    const { 
        isSearchingTorrents, 
        searchedTorrents, 
        searchTorrents,
        isStreaming, 
        isTorrentLoading, 
        currentTorrentLink, 
        startStream
    } = useTorrentStore();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery) return;
        searchTorrents(searchQuery, category);
    };


    const handleStream = (torrent, e) => {
        e.preventDefault();
        console.log(torrent)
        startStream(torrent)
    }

    return (
        <div className="h-full w-full border rounded-lg">
    
            <div className="p-6 w-full bg-base-100 sticky top-0 z-10">
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                    <input 
                        type="text"
                        placeholder="Search movies..."
                        className="input input-bordered flex-1"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </form>
            </div>
            
                { !isSearchingTorrents ? (
                            <div className="overflow-y-auto p-4">
                            <div className="grid grid-cols-4 gap-4">
                                {searchedTorrents.map((torrent) => (
                                    <div key={torrent.title} className="card bg-base-100 shadow-xl rounded-lg overflow-hidden w-full max-w-md">
                                        {/* Image section */}
                                        <figure className="w-full h-32 bg-primary/70 flex items-center justify-center">
                                        
                                        </figure>
                
                                        <div className="card-body p-4">
                                            <h2 className="card-title text-lg font-semibold text-base-content">{torrent.title}</h2>
                                            <div className="card-actions flex justify-end gap-2 mt-4">
                                                <button onClick={(e)=>{handleStream(torrent, e)}} className="btn bg-primary/40 flex-grow">
                                                    Stream
                                                </button>
            
                                                <button className="btn bg-neutral/20 flex-shrink">
                                                    <Clock />
                                                </button>
            
                                                <button className="btn bg-secondary/60 flex-shrink">
                                                    <Heart />
                                                </button>
                                            </div>
                                        </div>
            
                                    </div>
                
                                ))}
                            </div>
                        </div>
                    )
                    : (
                        <div className="flex items-center justify-center w-full h-full">
                            <div className="spinner-border text-primary" role="status">
                                <span className="sr-only">Loading...</span>
                            </div>
                        </div>
                    )
                }
        </div>
    );
    
};

export default MediaBrowser;
