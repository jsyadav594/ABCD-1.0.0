// src/components/RequireAuth.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RequireAuth = ({ children }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    // Verify auth by calling backend; backend reads httpOnly cookie
    fetch("/api/auth-data/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) {
          setAuthed(true);
        } else {
          window.location.href = "/login.html";
        }
      })
      .catch(() => {
        window.location.href = "/login.html";
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  return authed ? children : null;
};

export default RequireAuth;
