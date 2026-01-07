import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../UserContext";

const API_KEY = "AIzaSyCLZ48fk2Wbvrsp-oILMioYmKMPrbFWtoE";

function Video() {
  const { user } = useContext(UserContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);
  const [suggestedVideos, setSuggestedVideos] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [userReaction, setUserReaction] = useState(null); // 'like' | 'dislike' | null

  // ✅ Fetch video + suggestions
  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await axios.get(
          "https://www.googleapis.com/youtube/v3/videos",
          {
            params: {
              part: "snippet,statistics",
              id,
              key: API_KEY,
            },
          }
        );
        const videoData = response.data.items[0];
        setVideo(videoData);

        // Initialize from localStorage
        const storedLikes = localStorage.getItem(`likes_${id}`);
        const storedDislikes = localStorage.getItem(`dislikes_${id}`);
        const storedReaction = localStorage.getItem(`reaction_${id}`);

        setLikes(storedLikes ? parseInt(storedLikes) : 0);
        setDislikes(storedDislikes ? parseInt(storedDislikes) : 0);
        setUserReaction(storedReaction || null);
      } catch (error) {
        console.error("Error fetching video:", error);
      }
    };

    const fetchSuggestions = async () => {
      try {
        const response = await axios.get(
          "https://www.googleapis.com/youtube/v3/videos",
          {
            params: {
              part: "snippet,statistics",
              chart: "mostPopular",
              maxResults: 20,
              regionCode: "IN",
              key: API_KEY,
            },
          }
        );
        setSuggestedVideos(response.data.items);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    };

    fetchVideo();
    fetchSuggestions();
  }, [id]);

  // ✅ Like / Dislike Logic
  const handleLike = () => {
    if (!user) {
      alert("Please log in to like the video!");
      return;
    }

    if (userReaction === "like") {
      setLikes((prev) => prev - 1);
      setUserReaction(null);
      localStorage.removeItem(`reaction_${id}`);
    } else {
      setLikes((prev) => (userReaction === "dislike" ? prev + 1 : prev + 1));
      if (userReaction === "dislike") setDislikes((prev) => prev - 1);
      setUserReaction("like");
      localStorage.setItem(`reaction_${id}`, "like");
    }

    localStorage.setItem(`likes_${id}`, likes + 1);
  };

  const handleDislike = () => {
    if (!user) {
      alert("Please log in to dislike the video!");
      return;
    }

    if (userReaction === "dislike") {
      setDislikes((prev) => prev - 1);
      setUserReaction(null);
      localStorage.removeItem(`reaction_${id}`);
    } else {
      setDislikes((prev) => (userReaction === "like" ? prev + 1 : prev + 1));
      if (userReaction === "like") setLikes((prev) => prev - 1);
      setUserReaction("dislike");
      localStorage.setItem(`reaction_${id}`, "dislike");
    }

    localStorage.setItem(`dislikes_${id}`, dislikes + 1);
  };

  // ✅ Share video
  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert("✅ Video link copied to clipboard!");
  };

  // ✅ Comments
  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setComments([...comments, newComment]);
    setNewComment("");
  };

  if (!video)
    return (
      <div
        style={{
          color: "#fff",
          textAlign: "center",
          marginTop: "120px",
          backgroundColor: "#000",
          height: "100vh",
        }}
      >
        Loading...
      </div>
    );

  return (
    <div className="d-flex" style={{ backgroundColor: "#000", color: "#fff" }}>
      <div style={{ flex: 3, padding: "20px", paddingTop: "100px", paddingLeft: "150px" }}>
        {/* Video Player */}
        <iframe
          width="100%"
          height="550px"
          src={`https://www.youtube.com/embed/${id}`}
          title={video.snippet.title}
          allowFullScreen
          style={{ border: "1px solid grey", borderRadius: "20px" }}
        ></iframe>

        <div style={{ maxWidth: "100%" }}>
          <h3 style={{ marginTop: "20px" }}>{video.snippet.title}</h3>
          <div className="d-flex align-items-center">
            <p style={{ color: "#aaa", padding: "9px" }}>
              {video.snippet.channelTitle}
            </p>
          </div>
        </div>

        {/* ✅ Like/Dislike/Share */}
        <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
          <button
            onClick={handleLike}
            style={{
              backgroundColor: userReaction === "like" ? "#0f0" : "#222",
              border: "none",
              color: "white",
              padding: "8px 15px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            👍 {likes}
          </button>
          <button
            onClick={handleDislike}
            style={{
              backgroundColor: userReaction === "dislike" ? "#f00" : "#222",
              border: "none",
              color: "white",
              padding: "8px 15px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            👎 {dislikes}
          </button>
          <button
            onClick={handleShare}
            style={{
              backgroundColor: "#333",
              border: "none",
              color: "white",
              padding: "8px 15px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            🔗 Share
          </button>
        </div>

        {/* ✅ User Section */}
        <div style={{ marginTop: "20px" }}>
          {user ? (
            <div>
              <p>Welcome, {user.name} 👋</p>
              <img
                src={user.picture}
                alt={user.name}
                style={{ width: "60px", borderRadius: "50%" }}
              />
            </div>
          ) : (
            <p>Please log in to comment.</p>
          )}
        </div>

        {/* Comments */}
        <div style={{ marginTop: "30px" }}>
          <h5>Comments</h5>
          <div style={{ display: "flex", marginBottom: "10px" }}>
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "10px",
                border: "none",
                outline: "none",
                backgroundColor: "#222",
                color: "#fff",
              }}
            />
            <button
              onClick={handleAddComment}
              style={{
                marginLeft: "10px",
                backgroundColor: "#555",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "8px 15px",
                cursor: "pointer",
              }}
            >
              Post
            </button>
          </div>

          <div>
            {comments.length === 0 ? (
              <p style={{ color: "#aaa" }}>No comments yet.</p>
            ) : (
              comments.map((c, i) => (
                <p key={i} style={{ marginBottom: "10px" }}>
                  💬 {c}
                </p>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Suggested Videos */}
      <div
        style={{
          flex: 1,
          marginTop: "100px",
          padding: "20px",
          borderLeft: "1px solid #222",
          overflowY: "auto",
          height: "100vh",
          scrollbarWidth: "none",
        }}
      >
        <h5 style={{ marginBottom: "15px" }}>Suggested Videos</h5>
        {suggestedVideos.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "15px",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/video/${item.id}`)}
          >
            <img
              src={item.snippet.thumbnails.medium.url}
              alt={item.snippet.title}
              style={{ width: "120px", borderRadius: "10px" }}
            />
            <div style={{ marginLeft: "10px", color: "#fff" }}>
              <p style={{ fontSize: "0.9rem", fontWeight: "bold" }}>
                {item.snippet.title.slice(0, 50)}...
              </p>
              <p style={{ color: "#aaa", fontSize: "0.8rem" }}>
                {item.snippet.channelTitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Video;
