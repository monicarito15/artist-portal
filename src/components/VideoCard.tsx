import { useState } from 'react';

interface VideoCardProps {
    title: string;
    url: string;
    date: string;
    category?: string;
    duration?: string;
}

function VideoCard({ title, url, date, category, duration }: VideoCardProps) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="video-card">
            <div className="video-card-thumb">
                {playing ? (
                    <video controls autoPlay preload="auto">
                        <source src={url} type="video/mp4" />
                    </video>
                ) : (
                    <div className="video-placeholder" onClick={() => setPlaying(true)}>
                        <button className="play-btn" aria-label="Spill av">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5,3 19,12 5,21" />
                            </svg>
                        </button>
                    </div>
                )}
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
