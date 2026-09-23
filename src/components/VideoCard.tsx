import { useState } from 'react';

interface VideoCardProps {
    title: string;
    videoUrl: string;
    thumbnailUrl?: string;
    date: string;
    category?: string;
    duration?: string;
    views?: string;
}

function VideoCard({ title, videoUrl, thumbnailUrl, date, category, duration, views }: VideoCardProps) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="video-card">
            <div className="video-card-thumb">
                {playing ? (
                    <video controls autoPlay preload="auto">
                        <source src={videoUrl} type="video/mp4" />
                    </video>
                ) : (
                    <div className="video-placeholder" onClick={() => setPlaying(true)}>
                        {thumbnailUrl && (
                            <img src={thumbnailUrl} alt={title} className="thumbnail" />
                        )}
                        <button className="play-btn" aria-label="Spill av">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5,3 19,12 5,21" />
                            </svg>
                        </button>
                    </div>
                )}
                {duration && <span className="duration">{duration}</span>}
            </div>
            <div className="video-card-info">
                {category && (
                    <span className={`badge badge--${category.toLowerCase()}`}>
                        {category.toUpperCase()}
                    </span>
                )}
                <h3>{title}</h3>
                <p>{date}{views ? `  ·  ${views} visninger` : ''}</p>
            </div>
        </div>
    );
}

export default VideoCard;
