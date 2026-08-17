interface VideoCardProps {
  title: string;
  url: string;
  date: string;
}

function VideoCard({ title, url, date }: VideoCardProps) {

    return (
        <div>
            <h3>{title}</h3>
            <p>{date}</p>
            <video width="400" height="300" controls>
            <source src={url} type="video/mp4" />
            </video>                                      
        </div>
    );

}

export default VideoCard;