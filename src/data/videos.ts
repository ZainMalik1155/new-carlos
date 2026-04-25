export interface YouTubeVideo {
  id: string;          // YouTube video ID
  title: string;
  description: string;
  category?: string;
}

// Add more videos here in the future — they will automatically appear in the gallery.
export const videos: YouTubeVideo[] = [
  {
    id: "e3QbnrvvBxc",
    title: "Premier Roofing Solutions — Project Spotlight",
    description: "Watch our certified crew transform a Southern California home with a complete roof replacement.",
    category: "Project",
  },
];

export const getVideoById = (id: string) => videos.find((v) => v.id === id);
