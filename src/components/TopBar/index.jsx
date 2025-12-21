import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import axios from "axios";
import { useMatch, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import "./TopBar.module.css";

/**
 * TopBar - Hiển thị thông tin trên thanh tiêu đề.
 */
function TopBar() {
  const { user: getUser } = useAuth();

  const userMatch = useMatch("/users/:userId");
  const photosMatch = useMatch("/photos/:userId");
  const [login_name, setLoginName] = useState("");
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const userId =
    userMatch?.params?.userId || photosMatch?.params?.userId || null;

  useEffect(() => {
    if (!userId) return;

    async function fetchData() {
      try {
        const response = await axios.get(
          `https://438gyv-8081.csb.app/api/user/${userId}`,
          { withCredentials: true }
        );
        setUser(response.data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, [userId]);

  useEffect(() => {
    if (getUser) {
      setLoginName(getUser.first_name);
    } else {
      setLoginName("Please login!");
    }
  });

  async function handleLogout() {
    try {
      await axios.post("https://438gyv-8081.csb.app/admin/logout", {
        withCredentials: true,
      });
    } catch (err) {
      console.log(err);
    }
    navigate("/auth");
  }

  let rightText = "";

  if (userMatch?.params?.userId && user) {
    rightText = `${user.first_name} ${user.last_name}`;
  } else if (photosMatch?.params?.userId && user) {
    rightText = `Photos of ${user.first_name} ${user.last_name}`;
  } else if (userId && !user) {
    rightText = "User Not Found";
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit">
          Duong Quang Hao
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {login_name != "Please login!" && (
          <Typography variant="h5" color="inherit">
            {"Hello " + login_name}
          </Typography>
        )}

        {login_name == "Please login!" && (
          <Typography variant="h5" color="inherit">
            {login_name}
          </Typography>
        )}

        <Box sx={{ flexGrow: 1 }} />

        {login_name != "Please login!" && (
          <button
            onClick={(e) => {
              navigate("/addPhoto");
            }}
          >
            Add photo
          </button>
        )}

        <Box sx={{ flexGrow: 1 }} />

        {login_name != "Please login!" && (
          <button onClick={handleLogout}>Logout</button>
        )}

        <Box sx={{ flexGrow: 1 }} />

        {rightText && (
          <Typography variant="h6" color="inherit">
            {rightText}
          </Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
