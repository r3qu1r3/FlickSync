
export const howLongAgo = (timestamp) => {
    const now = new Date();
    const messageDate = new Date(timestamp);

    const diffInSeconds = Math.floor((now - messageDate) / 1000);
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;

    const diffInDays = Math.floor(diffInHours / 24);

    return `${diffInDays} days ago`;
};