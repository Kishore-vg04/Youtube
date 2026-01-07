import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "AIzaSyAdyt-2pS_YdhuBWqDhv1qdw5k8xQddgHg";

const Listvideos = ({ selectedCategory }) => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${selectedCategory}&type=video&maxResults=20&key=${API_KEY}`
        );
        setVideos(response.data.items);
      } catch (error) {
        console.error("Error fetching videos", error);
      }
    };
    fetchVideos();
  }, [selectedCategory]);

  return (
    <div
      style={{
        marginLeft: "240px",   // space for sidebar
        marginTop: "140px",    // ✅ navbar (56px) + category bar (≈80px) = total top offset
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "20px",
        padding: "20px",
        backgroundColor: "#0F0F0F",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {videos.map((video) => (
        <div
          key={video.id.videoId}
          style={{
            cursor: "pointer",
            backgroundColor: "#181818",
            borderRadius: "12px",
            overflow: "hidden",
            transition: "transform 0.2s ease-in-out",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <img
            src={video.snippet.thumbnails.medium.url}
            alt={video.snippet.title}
            style={{
              width: "100%",
              borderRadius: "12px 12px 0 0",
            }}
          />
          <div style={{ padding: "10px" }}>
            <h5 style={{ margin: "6px 0", fontSize: "15px" }}>
              {video.snippet.title}
            </h5>
            <p style={{ color: "#aaa", fontSize: "13px", margin: "0" }}>
              {video.snippet.channelTitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listvideos;
