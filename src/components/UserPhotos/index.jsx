import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import "./styles.css";

function UserPhotos() {
  const { user: getUser } = useAuth();
  const { userId } = useParams();
  const [userPhoto, setUserPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [commentError, setCommentError] = useState(null);
  const navigate = useNavigate();

  async function fetchPhotoData() {
    try {
      const res = await axios.get(
        `https://x323qp-3000.csb.app/api/photo/photosOfUser/${userId}`,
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
        `https://x323qp-3000.csb.app/commentsOfPhoto/${photoId}`,
        { comment: newComment },
        { withCredentials: true }
      );
      setNewComment("");
      await fetchPhotoData();
    } catch (err) {
      setCommentError("error!");
    }
  }

  function handleEdit(commentId) {
    navigate(`/editComment/${commentId}`);
  }

  async function deleteComment(commentId) {
    try {
      const res = await axios.delete(
        `https://x323qp-3000.csb.app/commentsOfPhoto/deleteComment/${commentId}`,
        { withCredentials: true }
      );
      alert("Delete OK!");
    } catch (err) {
      console.log(err);
    } finally {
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
                  {getUser._id == comment.user_id && (
                    <>
                      <button
                        onClick={() => handleEdit(comment._id.toString())}
                        className="updateComment"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteComment(comment._id.toString())}
                        className="deleteComment"
                      >
                        Delete
                      </button>
                    </>
                  )}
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
              <button className="updateComment" type="submit">
                Comment
              </button>
            </form>
            {commentError && <p style={{ color: "red" }}>{commentError}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default UserPhotos;
