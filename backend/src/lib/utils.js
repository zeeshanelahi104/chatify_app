import jwt from "jsonwebtoken";
import { ENV } from "./env.js";
const { JWT_SECRET, NODE_ENV } = ENV;
export const generateToken = (userId, res) => {
  if (!JWT_SECRET) {
    console.error("JWT_SECRET is not defined in environment variables");
    throw new Error("JWT_SECRET is not defined");
  }
  const token = jwt.sign({ userId }, JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie("token", token, {
    httpOnly: true, // XSS(Cross-Site Scripting) attacks protection
    secure: NODE_ENV === "development" ? false : true, // set to true in production
    sameSite: "strict", // CSRF(Cross-Site Request Forgery) protection
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in MS
  });
  return token;
};
