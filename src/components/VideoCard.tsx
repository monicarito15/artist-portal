interface VideoCardProps {
    title: string;
    url: string;
    date: string;
    category?: string;
    duration?: string;
}

function VideoCard({ title, url, date, category, duration }: VideoCardProps) {
    return (
        <div className="video-card">
            <div className="video-card-thumb">
                <video controls preload="none">
                    <source src={url} type="video/mp4" />
                </video>
                {category && <span className="badge">{category}</span>}
                {duration && <span className="duration">{duration}</span>}
            </div>
            <div className="video-card-info">
                <h3>{title}</h3>
                <p>{date}</p>
            </div>
        </div>
    );
}

export default VideoCard;
