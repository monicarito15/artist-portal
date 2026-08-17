interface VideoCardProps {
  title: string;
  url: string;
  date: string;
}

function VideoCard({ title, url, date }: VideoCardProps) {
    return (
        <div className="video-card">
            <video controls>
                <source src={url} type="video/mp4" />
            </video>
            <div className="video-card-info">
                <h3>{title}</h3>
                <p>{date}</p>
            </div>
        </div>
    );
}

export default VideoCard;