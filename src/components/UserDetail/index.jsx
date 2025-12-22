import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

/**
 * UserDetail - hiển thị thông tin chi tiết của user lấy từ backend.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(
        `https://x323qp-3000.csb.app/api/user/${userId}`,
        { withCredentials: true }
      );
      console.log(response.data);
      setUser(response.data);
    }
    fetchData();
  }, [userId]);

  if (error) {
    return <Typography variant="h6">{error}</Typography>;
  }

  if (!user) {
    return <Typography variant="body1">Loading...</Typography>;
  }

  return (
    <>
      <p>ID: {user._id}</p>
      <p>First Name: {user.first_name}</p>
      <p>Last Name: {user.last_name}</p>
      <p>Location: {user.location}</p>
      <p>Description: {user.description}</p>
      <p>Occupation: {user.occupation}</p>
      <button className="button-navigate" onClick={() => navigate(`/photos/${userId}`)}>Photos</button>
    </>
  );
}

export default UserDetail;
