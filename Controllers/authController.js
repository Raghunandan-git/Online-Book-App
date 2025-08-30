import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/validators.js';

const usersFilePath = path.join('data', 'user.json');

// Helper to read users from JSON
const readUsers = () => {
  const data = fs.readFileSync(usersFilePath);
  return JSON.parse(data);
};

// Helper to write users to JSON
const writeUsers = (users) => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

// Register (Task 6)
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    let users = readUsers();

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      isAdmin: false,
    };

    users.push(newUser);
    writeUsers(users);

    res.status(201).json({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      isAdmin: newUser.isAdmin,
      role: "customer",
      token: generateToken(newUser.id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login (Task 7)
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const users = readUsers();
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      role: "customer",
      token: generateToken(user.id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
