"use client"
import React, { useEffect, useState } from "react";

type Video = {
  id: string;
  url: string;
  title: string;
  description: string;
};

const Page = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const videoContainerRef = React.useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);



  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoading(true)
      try {
        const response = await fetch("/api/videos");
        const data = await response.json();
        setVideos(data); // ✅ triggers re-render
        console.log(data, "fetched videos");
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideos();
  }, []);


  const onMouseEnter = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.play()
    video.playbackRate = 1.5; // Speed up playback
  };

  const onMouseLeave = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.pause();
    video.currentTime = 0;
    };
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Videos</h1>
      {
isLoading ? <p className="text-2xl text-center">Loading videos...</p> : null
      }
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <div ref={videoContainerRef}  key={video.id} className="border rounded-lg shadow-lg">
            <video onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className="w-full h-120 object-cover rounded-t-lg cursor-pointer" muted>
              <source src={video.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">
                {video.title}
              </h2>
              <p className="text-gray-600">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
