import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { hashPassword, isPasswordCorrect } from "../utils/hashPassword.js";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
  {
    avatar: {
      type: String,
      trim: true,
    },
    fullname: {
      type: String,
      trim: true,
      minLength: 3,
      maxLength: 30,
      required: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: true
    },
    password: {
      type: String,
      trim: true,
      required: true
    },
    currency: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Currency",
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true }
);

const currencySchema = new Schema({
  currency: {
    type: String,
    lowercase: true,
    trim: true,
    default: "$",
  },
});

userSchema.pre("save", async function () {
  const password = this.password;
  const saltRounds = 10;

  if (!this.isModified("password")) return next();

  this.password = await hashPassword(password, saltRounds);
});

userSchema.methods.isPasswordCorrect = async function (password) {
  return await isPasswordCorrect(password, this.password);
};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
};

userSchema.methods.generateRefreshToken = function () {
  return jwt.sign(
    {
      _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
  );
};

export const User = mongoose.model("User", userSchema);
export const Currency = mongoose.model("Currency", currencySchema);
