const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5274";

export interface Video {
    id: number;
    title: string;
    videoUrl: string;
    thumbnailUrl?: string;
    date: string;
    category: string;
    duration: string;
    views?: string;
}

export const getvideos = async (): Promise<Video[]> => {
    const response = await fetch(`${API_URL}/videos`);
    return response.json();
};
