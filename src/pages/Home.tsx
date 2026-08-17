import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import { getvideos } from "../services/azureStorage";
import type { Video } from "../services/azureStorage";

const CATEGORIES = ["Alle", "Bak kulissene", "Live", "Intervju", "Q&A", "Tutorial", "Melding"];

function Home() {
    const [videos, setVideos] = useState<Video[]>([]);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("Alle");
    const [viewGrid, setViewGrid] = useState(true);

    useEffect(() => {
        getvideos().then(setVideos);
    }, []);

    const filtered = videos.filter((v) => {
        const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
        const matchCategory = activeCategory === "Alle" || v.category === activeCategory;
        return matchSearch && matchCategory;
    });

    return (
        <main className="content-section">
            <div className="search-bar">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    placeholder="Søk etter videoer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="filters-bar">
                <div className="filters-left">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            className={`pill${activeCategory === cat ? " active" : ""}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="filters-right">
                    <select className="sort-select">
                        <option>Nyeste først</option>
                        <option>Eldste først</option>
                    </select>
                    <div className="view-toggle">
                        <button className={`view-btn${viewGrid ? " active" : ""}`} onClick={() => setViewGrid(true)}>⊞</button>
                        <button className={`view-btn${!viewGrid ? " active" : ""}`} onClick={() => setViewGrid(false)}>☰</button>
                    </div>
                </div>
            </div>

            <p className="video-count">Viser {filtered.length} {filtered.length === 1 ? "video" : "videoer"}</p>

            <div className={`video-grid${viewGrid ? "" : " list-view"}`}>
                {filtered.map((video) => (
                    <VideoCard
                        key={video.id}
                        title={video.title}
                        url={video.url}
                        date={video.date}
                        category={video.category}
                        duration={video.duration}
                    />
                ))}
            </div>
        </main>
    );
}

export default Home;
