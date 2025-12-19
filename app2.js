//Question 5: Error Handling & Validation (10 Marks)
//Part A: Signup Validation Middleware (5 Marks)

const validateSignup = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!/^[a-z0-9]{3,}$/i.test(username))
    return res.status(400).json({ message: "Invalid username" });

  if (!/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Invalid email" });

  if (!/^(?=.*\d).{8,}$/.test(password))
    return res.status(400).json({ message: "Weak password" });

  next();
};

//Part B: Global Error Handler (5 Marks)

const errorHandler = (err, req, res, next) => {
  console.error(`[${new Date().toISOString()}]`, err.message);
  res.status(err.status || 500).json({
    message: process.env.NODE_ENV === "production" ? "Server Error" : err.message
  });
};

app.use(errorHandler);


//Question 6: Protected Routes (10 Marks)

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/signin" />;

  return children;
}

//Question 7: Add Product Form (12 Marks)

function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !price || !image) return alert("All fields required");
    if (price <= 0) return alert("Invalid price");

    setLoading(true);
    await axios.post("/products", { title, price, image });
    setTitle(""); setPrice(""); setImage("");
    setLoading(false);
  };

  return (
    <form>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <input value={price} onChange={e => setPrice(e.target.value)} />
      <input value={image} onChange={e => setImage(e.target.value)} />
      <button onClick={handleSubmit} disabled={loading}>Add</button>
    </form>
  );
}


//Logout Functionality (8 Marks)
//Header Component (4 Marks)

{user ? (
  <>
    <span>{user.username}</span>
    <button onClick={logout}>Logout</button>
  </>
) : (
  <>
    <Link to="/signin">Sign In</Link>
    <Link to="/signup">Sign Up</Link>
  </>
)}

//AuthContext Logout : (4 Marks)
const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setUser(null);
  navigate("/");
};