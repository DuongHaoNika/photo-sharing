import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

/**
 * UserList - hiển thị danh sách người dùng lấy từ backend.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(
          "https://438gyv-8081.csb.app/api/user/list",
          { withCredentials: true }
        );
        setLoading(false);
        setError(false);
        console.log(response.data);
        setUsers(response.data);
      } catch (err) {
        setLoading(false);
        setError("Error");
      }
    }
    fetchData();
  }, []);

  console.log("users ne: ", users);

  if (loading) return <Typography>Loading users...</Typography>;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <div>
      <Typography variant="body1">
        This is the user list, which takes up 3/12 of the window. You might
        choose to use <a href="https://mui.com/components/lists/">Lists</a> and{" "}
        <a href="https://mui.com/components/dividers/">Dividers</a> to display
        your users like so:
      </Typography>

      <List component="nav">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>

      <Typography variant="body1">
        Data is now fetched from the backend API.
      </Typography>
    </div>
  );
}

export default UserList;
