import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const Form = () => {
  const [formData, setFormData] = useState({
    username: "emilys",
    password: "emilyspass",
  });

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "https://dummyjson.com/auth/login",
        {
          ...formData,
          expiresInMins: 30,
        }
      );

      toast.success("Login successful");
      setUser(res.data);

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <div className="card">
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Submit"}
          </button>
        </form>

        {user && (
          <div className="profile">
            <img src={user.image} alt="profile" />
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>@{user.username}</p>
            <span>{user.gender}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form;