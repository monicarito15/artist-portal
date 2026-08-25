const AZURE_BASE_URL = "https://aagefanpage.blob.core.windows.net/videos";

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
    return [
        {
            id: 1,
            title: "Lydstudio: Innspilling av 'Brenner'",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "14. feb. 2025",
            category: "Backstage",
            duration: "35:08",
            views: "9,9k"
        },
        {
            id: 2,
            title: "Midnatt – Akustisk sesjon",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "08. jan. 2025",
            category: "Konsert",
            duration: "18:22",
            views: "21,0k"
        },
        {
            id: 3,
            title: "Nattens Ekko – Live Oslo Spektrum",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. nov. 2024",
            category: "Konsert",
            duration: "1:42:10",
            views: "14,8k"
        },
        {
            id: 4,
            title: "Bak Scenen – Bergen Turneen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "03. okt. 2024",
            category: "Backstage",
            duration: "28:45",
            views: "8,3k"
        },
        {
            id: 5,
            title: "Iskaldt Hjerte – Offisiell Musikkvideo",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "22. aug. 2024",
            category: "Musikkvideo",
            duration: "4:12",
            views: "32,1k"
        },
        {
            id: 6,
            title: "Intervju: Veien til toppen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "10. juli 2024",
            category: "Intervju",
            duration: "52:30",
            views: "6,2k"
        },
        {
            id: 7,
            title: "Konsert Tromsø – Midnattssol",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "01. juni 2024",
            category: "Konsert",
            duration: "1:55:10",
            views: "18,4k"
        },
        {
            id: 8,
            title: "Sommernatt – Offisiell Musikkvideo",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. mai 2024",
            category: "Musikkvideo",
            duration: "3:58",
            views: "25,7k"
        },
        {
            id: 9,
            title: "Intervju – 50 år på scenen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "01. april 2024",
            category: "Intervju",
            duration: "41:05",
            views: "11,3k"
        },
    ];
};
