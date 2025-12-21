import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import axios from "axios";
import "./styles.css";

function UserPhotos() {
  const { userId } = useParams();
  const [userPhoto, setUserPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [commentError, setCommentError] = useState(null);
  const navigate = useNavigate();

  async function fetchPhotoData() {
    try {
      const res = await axios.get(
        `https://438gyv-8081.csb.app/api/photo/photosOfUser/${userId}`,
        { withCredentials: true }
      );
      console.log(res.data);
      setUserPhoto(res.data);
    } catch (err) {
      setError("No photos found for this user");
    }
  }

  useEffect(() => {
    fetchPhotoData();
  }, [userId]);

  if (error) return <p>{error}</p>;
  if (!userPhoto) return <p>Loading...</p>;
  console.log(userPhoto.length);

  async function handleSubmit(e, photoId) {
    e.preventDefault();

    try {
      const res = await axios.post(
        `https://438gyv-8081.csb.app/commentsOfPhoto/${photoId}`,
        { comment: newComment },
        { withCredentials: true }
      );
      setNewComment("");
      await fetchPhotoData();
    } catch (err) {
      setCommentError("error!");
    }
  }

  return (
    <div>
      {userPhoto.map((photo) => {
        return (
          <div>
            <img
              src={`data:image/jpeg;base64,${photo.base64}`}
              alt={photo.file_name}
            />
            <div>
              {photo.comments.map((comment) => (
                <div className="comment-div">
                  <b>{comment.user}</b>
                  <p>{comment.comment}</p>
                  <p>{comment.date_time}</p>
                </div>
              ))}
            </div>
            <form
              className="newComment"
              onSubmit={(e) => handleSubmit(e, photo._id)}
            >
              <label>Comment</label>
              <input
                className="input-comment"
                name="comment"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit">Comment</button>
            </form>
            {commentError && <p style={{ color: "red" }}>{commentError}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default UserPhotos;
