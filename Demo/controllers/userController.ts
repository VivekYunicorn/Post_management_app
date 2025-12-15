import { User } from "../models/User.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";

export const registerUser = async (req: Request, res: Response) => {
  let { name, email, password } = req.body;

  try {
    const existedUser = await User.findOne({ email });
    if (existedUser)
      return res.status(400).json({ message: "User already exists" });

    const hashpass = await bcrypt.hash(password, 10);

    const CreatedUser = await User.create({
      name,
      email,
      password: hashpass,
    });

    res.json({
      message: "User Created Successfully...",
      data: CreatedUser,
    });
  } catch (err) {
    console.log("error: ", err);
  }
};

export const userlogin = async (req: Request, res: Response) => {
  try {
    let { email, password } = req.body;
    const existedUser = await User.findOne({ email });

    if (!existedUser)
      return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, existedUser.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const secretKey = process.env.SECRET_KEY;

    if (!secretKey) {
    throw new Error("SECRET_KEY is not defined in environment variables");
    }

    const token = jwt.sign(
    { id: existedUser._id, email: existedUser.email },
    secretKey,
    { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      message: "Login Successful",
      user: existedUser,
    })
  } catch (err) {
    console.log(err);
  }
};

export const logout = async (req: Request, res: Response) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.json({ message: "Logged out successfully" });
};
