import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import { getvideos } from "../services/azureStorage";
import type { Video } from "../services/azureStorage";


function Home() {
    const [videos, setvideos] = useState<Video[]>([]);

    useEffect(() => {
        getvideos().then(setvideos);
    }, []);


    return (
        <main>
            <h2>Videoer</h2>
            <div className="video-grid">
                {videos.map((video) => (
                    <VideoCard
                        key={video.id}
                        title={video.title}
                        url={video.url}
                        date={video.date}
                    />
                ))}
            </div>
        </main>
    );
}

export default Home;