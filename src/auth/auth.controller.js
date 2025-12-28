import jwt from "jsonwebtoken";

const users = []; // in-memory (OK for assessment)

export const register = async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const user = {
    id: users.length + 1,
    email,
    password, // hashed skipped for speed
    role: role || "Viewer"
  };

  users.push(user);

  return res.status(201).json({
    message: "User registered successfully",
    user: { id: user.id, email: user.email, role: user.role }
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.json({
    message: "Login successful",
    token
  });
};
