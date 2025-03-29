import { useRef, useState, useEffect } from 'react';
import { useTorrentStore } from '../../store/useTorrentStore';
import { Home, BarChart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const VideoPlayer = ({ magnetLink }) => {
    const videoRef = useRef(null);
    const { stopStream, startSearchingTorrents, isStreaming } = useTorrentStore();

    const [stats, setStats] = useState([]);
    const [showStats, setShowStats] = useState(false);
    const [downloadSpeed, setDownloadSpeed] = useState(0);

    useEffect(() => {
        let lastBufferedTime = 0;
        let lastBufferedAmount = 0;
    
        const interval = setInterval(() => {
            const video = videoRef.current;
            if (!video || video.paused) return;
    
            const buffered = video.buffered;
            const currentTime = video.currentTime;
    
            // Get the latest buffered range (last buffered end time)
            const currentBufferedTime = buffered.length ? buffered.end(buffered.length - 1) : 0;
            
            // Calculate the buffered amount over the interval
            const bufferedAmount = currentBufferedTime - currentTime;
            
            // Calculate download speed (buffer difference / time difference)
            const timeDifference = currentTime - lastBufferedTime;
            const downloadSpeed = timeDifference > 0 ? (bufferedAmount / timeDifference) : 0;
    
            setDownloadSpeed(downloadSpeed.toFixed(2)); // Store the download speed (in units of video time per second)
    
            // Store the current buffered data for the next interval
            lastBufferedTime = currentTime;
            lastBufferedAmount = bufferedAmount;
    
            // Update stats
            setStats((prevStats) => [
                ...prevStats.slice(-10),
                {
                    time: currentTime,
                    speed: video.playbackRate,
                    buffer: bufferedAmount.toFixed(2),
                    resolution: `${video.videoWidth}x${video.videoHeight}`,
                },
            ]);
        }, 1000);
    
        return () => clearInterval(interval);
    }, []);
    

    const handleHome = () => {
        stopStream();
        startSearchingTorrents();
    };




    return (
        <div className="relative w-full h-full flex flex-col">
            {/* Navigation Bar */}
            <div className="flex items-center justify-between p-4 bg-gray-900 text-white shadow-md">
                <button className="btn btn-primary btn-md" onClick={handleHome}> 
                    <Home className="w-5 h-5 mr-2" /> Home
                </button>
                <button className="btn btn-accent btn-md" onClick={() => setShowStats(!showStats)}> 
                    <BarChart className="w-5 h-5 mr-2" /> {showStats ? 'Hide Stats' : 'Streaming Stats'}
                </button>
            </div>
            
            {/* Video Player */}
            {
                isStreaming && (
                    <video 
                        ref={videoRef}
                        controls 
                        autoPlay 
                        className="flex-1 bg-black relative w-full h-full"
                        src={`http://localhost:8080/api/stream/video?magnetLink=${magnetLink}`}
                    >
                        Your browser doesn't support video.
                    </video>
                )
            }

            {/* Streaming Stats */}
            {showStats && (
                <div className="p-4 bg-gray-800 text-white">
                    <h2 className="text-lg font-bold mb-2">Streaming Stats</h2>
                    <ResponsiveContainer width="100%" height="60%">
                        <LineChart data={stats}>
                            <XAxis dataKey="time" stroke="#ddd" />
                            <YAxis stroke="#ddd" />
                            <Tooltip />
                            <Line type="monotone" dataKey="buffer" stroke="#ff9800" strokeWidth={2} name="Buffer Size" />
                        </LineChart>
                    </ResponsiveContainer>

                    <p className="mt-2 text-sm">
                        <strong>Video Resolution:</strong> {stats.length > 0 ? stats[stats.length - 1].resolution : 'Loading...'}
                    </p>

                    <p className="mt-2 text-sm">
                        <strong>Download Speed Estimation:</strong> {downloadSpeed} KB/s
                    </p>
                </div>
            )}
        </div>
    );
};

export default VideoPlayer;
