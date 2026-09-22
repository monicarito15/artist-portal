const API_URL = "http://localhost:5274";

export interface Video {
    id: number;
    title: string;
    url: string;
    date: string;
    category: string;
    duration: string;
    views?: string;
}

export const getvideos = async (): Promise<Video[]> => {
    const response = await fetch(`${API_URL}/videos`);
    const data = await response.json();
    return data.map((v: Video) => ({
        ...v,
        url: "https://aagefanpage.blob.core.windows.net/videos/9892553-hd_1920_1080_24fps.mp4"
    }));
};
