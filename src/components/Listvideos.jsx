import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_KEY = "AIzaSyCLZ48fk2Wbvrsp-oILMioYmKMPrbFWtoE";

function Listvideos({ active }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://www.googleapis.com/youtube/v3/search",
          {
            params: {
              part: "snippet",
              maxResults: 20,
              q: active === "All" ? "trending" : active,
              type: "video",
              regionCode: "IN",
              relevanceLanguage: "ta",
              key: API_KEY,
            },
          }
        );
        console.log(response);
        setVideos(response.data.items || []);
      } catch (err) {
        console.error("Error fetching videos:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [active]);

  if (loading)
    return (
      <div style={{ color: "#fff", textAlign: "center", marginTop: "120px" }}>
        Loading...
      </div>
    );
  if (error)
    return (
      <div style={{ color: "red", textAlign: "center", marginTop: "120px" }}>
        Error: {error}
      </div>
    );

  return (
    <>
    <div
      style={{
        marginTop: "100px",
        marginLeft: "250px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "24px",
        padding: "20px",
        backgroundColor: "#000",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      {videos.map((video) => (
        <div
          key={video.id.videoId}
          onClick={() => navigate(`/video/${video.id.videoId}`)} // 👈 navigate to video page
          style={{
            backgroundColor: "#0F0F0F",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03)";
            e.currentTarget.style.boxShadow =
              "0 4px 20px rgba(255,255,255,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <img
            src={video.snippet.thumbnails.medium.url}
            alt={video.snippet.title}
            style={{
              width: "100%",
              height: "200px",
              borderRadius: "10px",
              objectFit: "cover",
            }}
          />

          <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "#333",
              }}
            ></div>
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  marginBottom: "5px",
                  color: "#fff",
                  lineHeight: "1.4",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {video.snippet.title}
              </p>
              <p style={{ color: "#aaa", fontSize: "13px" }}>
                {video.snippet.channelTitle}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}

export default Listvideos;
