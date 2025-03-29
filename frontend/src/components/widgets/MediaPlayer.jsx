import { useTorrentStore } from "../../store/useTorrentStore"

export default MediaPlayer = () => {
    const { currentTorrentLink } = useTorrentStore() 

    return (
        <div className="flex-1 mt-8">
            <div className="card w-full h-full bg-base-100 shadow-xl overflow-hidden">
                {!isStreaming ? (
                    <div className="card-body flex items-center justify-center h-full">
                        <div className="flex flex-col items-center justify-center text-center py-12">
                            <div className="w-24 h-24 rounded-full bg-base-200 flex items-center justify-center mb-6">
                                <Play className="h-12 w-12 text-primary" />
                            </div>
                            <h2 className="card-title text-2xl mb-2">Ready to Stream</h2>
                            <p className="text-base-content/70 max-w-md mb-6">
                                Paste a magnet link in the search bar above to start streaming content directly in your browser.
                            </p>
                            <div className="card-actions">
                                <button className="btn btn-outline btn-primary" onClick={setIsBrowsing(true)} >Browse Library</button>
                                <button className="btn btn-ghost">Recent Torrents</button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col h-full">
                        <VideoPlayer magnetLink={currentTorrentLink} />
                    </div>
                )}
            </div>
        </div>
    )
}