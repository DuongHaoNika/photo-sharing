import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./style.css";

function EditComment() {
  const { commentId } = useParams();
  const [comment, setComment] = useState("");
  const [editComment, setEditComment] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const comment = await axios.get(
          `https://x323qp-3000.csb.app/commentsOfPhoto/comment/${commentId}`,
          { withCredentials: true }
        );
        if (!comment) {
          alert("khong thay comment");
        }
        setEditComment(comment.data.comment);
        setComment(comment.data.comment);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, [commentId]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.put(
        `https://x323qp-3000.csb.app/commentsOfPhoto/update/${commentId}`,
        { updateComment: editComment },
        { withCredentials: true }
      );
      alert("Updated successfully!");
      navigate(-1);
    } catch (err) {
      console.log(err);
      alert("Updated failed!");
    }
  }

  return (
    <>
      <h2>Edit comment</h2>
      <b>Original Comment</b>
      <p>{comment}</p>
      <b>Update Comment</b>
      <form onSubmit={handleSubmit}>
        <input
          className="editComment"
          name="updateComment"
          value={editComment}
          onChange={(e) => setEditComment(e.target.value)}
        />
        <button className="editCommentBtn" type="submit">
          Apply
        </button>
      </form>
    </>
  );
}

export default EditComment;
