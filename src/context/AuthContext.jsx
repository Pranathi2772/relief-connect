import React, { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS, loadData, saveData } from "../storage";

const AuthContext = createContext();

const defaultUsers = [
  { username: "admin", password: "admin123", role: "admin", name: "Admin User" },
  { username: "donor", password: "donor123", role: "donor", name: "Donor User" },
  { username: "recipient", password: "rec123", role: "recipient", name: "Recipient User" },
  { username: "logistics", password: "log123", role: "logistics", name: "Logistics User" },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // SHARED DATA
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);

  // load everything on first render
  useEffect(() => {
    const storedUsers = loadData(STORAGE_KEYS.USERS);
    if (storedUsers && storedUsers.length > 0) {
      setUsers(storedUsers);
    } else {
      setUsers(defaultUsers);
      saveData(STORAGE_KEYS.USERS, defaultUsers);
    }

    const storedCurrent = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (storedCurrent) {
      setCurrentUser(JSON.parse(storedCurrent));
    }

    setDonations(loadData(STORAGE_KEYS.DONATIONS));
    setRequests(loadData(STORAGE_KEYS.REQUESTS));
  }, []);

  // persist when things change
  useEffect(() => {
    if (users.length > 0) {
      saveData(STORAGE_KEYS.USERS, users);
    }
  }, [users]);

  useEffect(() => {
    saveData(STORAGE_KEYS.DONATIONS, donations);
  }, [donations]);

  useEffect(() => {
    saveData(STORAGE_KEYS.REQUESTS, requests);
  }, [requests]);

  function login(username, password) {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) return { success: false, message: "Invalid username or password" };

    setCurrentUser(user);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return { success: true };
  }

  function register({ name, username, password, role }) {
    const existing = users.find((u) => u.username === username);
    if (existing) {
      return { success: false, message: "Username already exists" };
    }
    const newUser = { name, username, password, role };
    setUsers((prev) => [...prev, newUser]);
    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  const value = {
    users,
    currentUser,
    login,
    register,
    logout,
    donations,
    setDonations,
    requests,
    setRequests,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
