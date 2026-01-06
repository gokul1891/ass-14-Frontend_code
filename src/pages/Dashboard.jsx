import "../App.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // 🔒 If not logged in
    if (!token) {
      navigate("/");
      return;
    }

    const fetchCustomers = async () => {
      try {
        const res = await axios.get(
          " https://ass-14-backend.onrender.com/api/customers",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCustomers(res.data);
      } catch {
        alert("Session expired. Please login again");
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    fetchCustomers();
  }, [navigate]);

  // 🚪 Logout function
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>

        <p style={{ marginBottom: "10px" }}>
          Logged in successfully ✅
        </p>

        {customers.length === 0 && <p>No customers found</p>}

        {customers.map((c) => (
          <p key={c._id}>{c.name}</p>
        ))}

        {/* 🔗 Small link to go back */}
        <div className="link">
          <span
            style={{ cursor: "pointer" }}
            onClick={logout}
          >
            Logout / Go to Login
          </span>
        </div>
      </div>
    </div>
  );
}
