import "./App.css";

import React from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AddPhoto from "./components/AddPhoto";
import EditComment from "./components/EditComment";

const App = () => {
  return (
    // Bọc AuthProvider ở ngoài cùng để toàn bộ app truy cập được user
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/auth" element={<LoginRegister />} />

          <Route element={<ProtectedRoute />}>
            <Route path="*" element={<MainLayout />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

const MainLayout = () => {
  return (
    <div>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TopBar />
        </Grid>
        <div className="main-topbar-buffer" />
        <Grid item sm={3}>
          <Paper className="main-grid-item">
            <UserList />
          </Paper>
        </Grid>
        <Grid item sm={9}>
          <Paper className="main-grid-item">
            <Routes>
              <Route path="/users/:userId" element={<UserDetail />} />
              <Route path="/photos/:userId" element={<UserPhotos />} />
              <Route path="/users" element={<UserList />} />
              <Route path="/addPhoto" element={<AddPhoto />} />
              <Route path="/editComment/:commentId" element={<EditComment />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
};

export default App;
