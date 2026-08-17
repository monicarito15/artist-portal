const AZURE_BASE_URL = "https://aagefanpage.blob.core.windows.net/videos";

export interface Video {
    id: number;
    title: string;
    url: string;
    date: string;
    category: string;
    duration: string;
}

export const getvideos = async (): Promise<Video[]> => {
    return [
        {
            id: 1,
            title: "Konsert Oslo 2026",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. august 2026",
            category: "Live",
            duration: "12:45"
        },
        {
            id: 2,
            title: "Bak kulissene — Nidarosdomen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "10. august 2026",
            category: "Bak kulissene",
            duration: "18:32"
        },
        {
            id: 3,
            title: "Intervju med Åge — NRK",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "5. august 2026",
            category: "Intervju",
            duration: "25:10"
        },
        {
            id: 4,
            title: "Q&A med fansen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "1. august 2026",
            category: "Q&A",
            duration: "34:55"
        },
        {
            id: 5,
            title: "Soundcheck — Trondheim",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "28. juli 2026",
            category: "Bak kulissene",
            duration: "8:20"
        },
        {
            id: 6,
            title: "Konsert Bergen — Bergenfest",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "20. juli 2026",
            category: "Live",
            duration: "1:42:00"
        },
        {
            id: 7,
            title: "Personlig melding fra Åge",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. juli 2026",
            category: "Melding",
            duration: "3:12"
        },
        {
            id: 8,
            title: "Tutorial — Gitarakkorder fra Lys og Varme",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "10. juli 2026",
            category: "Tutorial",
            duration: "22:48"
        },
        {
            id: 9,
            title: "Intervju — 50 år på scenen",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "1. juli 2026",
            category: "Intervju",
            duration: "41:05"
        },
        {
            id: 10,
            title: "Konsert Stavanger 2026",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "25. juni 2026",
            category: "Live",
            duration: "1:28:33"
        },
        {
            id: 11,
            title: "Melding fra Åge — sommer 2026",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "20. juni 2026",
            category: "Melding",
            duration: "5:02"
        },
        {
            id: 12,
            title: "Bak kulissene — Skatval",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. juni 2026",
            category: "Bak kulissene",
            duration: "14:17"
        },
        {
            id: 13,
            title: "Tutorial — Trondheimsnatt på gitar",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "10. juni 2026",
            category: "Tutorial",
            duration: "19:44"
        },
        {
            id: 14,
            title: "Q&A — spørsmål fra fans del 2",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "5. juni 2026",
            category: "Q&A",
            duration: "28:30"
        },
        {
            id: 15,
            title: "Konsert Tromsø — midnattssol",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "1. juni 2026",
            category: "Live",
            duration: "1:55:10"
        }
    ];
};
