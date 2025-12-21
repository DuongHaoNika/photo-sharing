import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./style.css";

const API_URL = `https://438gyv-8081.csb.app/photos/new`;

function AddPhoto() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files && e.target.files[0];
    if (selectedFile) {
      setFile(e.target.files[0]);
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
    }
  };

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const res = await axios.post(API_URL, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Upload successfully!");

      navigate(`/photos/${res.data.user_id}`);
    } catch (err) {
      console.error(err);
      // Nếu lỗi 401: Chưa đăng nhập, lỗi 400: Không có file
      if (err.response && err.response.status === 401) {
        alert("You need to login first!");
        navigate("/auth");
      } else {
        alert("Upload Failed! Check console for details.");
      }
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h3>Upload New Photo</h3>
      <form onSubmit={handleSubmit}>
        <label>Select Photo: </label>
        <input
          type="file"
          onChange={handleFileChange}
          name="photo"
          accept="image/*"
        />
        <br />
        {preview && (
          <div style={{ marginBottom: "20px" }}>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: "300px",
                borderRadius: "10px",
                border: "1px solid black",
                marginTop: "20px",
              }}
            />
          </div>
        )}
        <br />
        <button type="submit" className="btn">
          Upload
        </button>
      </form>
    </div>
  );
}

export default AddPhoto;
