import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import { getvideos } from "../services/azureStorage";
import type { Video } from "../services/azureStorage";

const CATEGORIES = ["Alle", "Konsert", "Backstage", "Musikkvideo", "Intervju"];

function Home() {
    const [videos, setVideos] = useState<Video[]>([]);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("Alle");
    const [sort, setSort] = useState("newest");

    useEffect(() => {
        getvideos().then(setVideos);
    }, []);

    const filtered = videos
        .filter((v) => {
            const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
            const matchCategory = activeCategory === "Alle" || v.category === activeCategory;
            return matchSearch && matchCategory;
        })
        .sort((a, b) => sort === "newest" ? b.id - a.id : a.id - b.id);

    return (
        <>
            <section className="home-hero">
                <img src="/hero.jpg" alt="" className="home-hero-bg" />
                <div className="home-hero-overlay" />
                <div className="home-hero-content">
                    <span className="home-hero-label">Eksklusivt medlemsinnhold</span>
                    <h1 className="home-hero-title">Videoarkiv</h1>
                </div>
            </section>

            <main className="home-content">
                <div className="home-toolbar">
                    <div className="search-bar">
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Søk etter tittel..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="filters-pills">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                className={`pill${activeCategory === cat ? " active" : ""}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <select
                        className="sort-select"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="newest">Nyeste først</option>
                        <option value="oldest">Eldste først</option>
                    </select>
                </div>

                <p className="video-count">{filtered.length} videoer funnet</p>

                <div className="video-grid">
                    {filtered.map((video) => (
                        <VideoCard key={video.id} {...video} />
                    ))}
                </div>
            </main>
        </>
    );
}

export default Home;
