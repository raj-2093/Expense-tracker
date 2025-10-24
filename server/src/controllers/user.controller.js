import { Currency, User } from "../models/user.model.js";
import { generateAccessAndRefreshTokens } from "../utils/accessAndRefreshTokens.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse, apiResponseMessages } from "../utils/ApiResponse.js";
import { isPasswordCorrect } from "../utils/hashPassword.js";
import {
  areFieldsEmpty,
  isEmailValid,
  isFieldEmpty,
} from "../utils/validations.js";
import { asyncHandler } from "../utils/wrappers.js";
import jwt from "jsonwebtoken";

// ---------------------------------------- AUTH ----------------------------------------

export const registerHandler = asyncHandler(async (req, res) => {
  const { avatar, email, fullname, password } = req.body;
  let {currency} = req.body;

  if (areFieldsEmpty([email, fullname, password])) {
    throw new ApiError(400, apiResponseMessages.common.emptyField);
  }

  if (isFieldEmpty(currency)) {
    currency = "$";
  }
  currency = currency?.toLowerCase();

  if (!isEmailValid(email)) {
    throw new ApiError(
      400,
      apiResponseMessages.common.invalidField("email", "email")
    );
  }

  const existedUser = await User.findOne({ email });

  if (existedUser) {
    throw new ApiError(
      409,
      apiResponseMessages.auth.userRegisteration.userAlreadyExists
    );
  }

  let currencyDoc = await Currency.findOne({currency: currency})

  if(!currencyDoc) {
    currencyDoc = await Currency.create({
        currency
    })
  }

  const user = await User.create({
    avatar,
    email,
    fullname,
    password,
    currency: currencyDoc?._id
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshtoken"
  );

  if (!createdUser) {
    throw new ApiError(500, apiResponseMessages.auth.userRegisteration.error);
  }

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        createdUser,
        apiResponseMessages.auth.userRegisteration.success
      )
    );
});

export const loginHandler = asyncHandler(async (req, res) => {
  /**
   * -------------------- Login flow --------------------
   *
   * {email, password} <= req.body
   * throw error if email or password is empty
   * throw error if email is invalid
   * throw error if email doesn't exist
   * throw error if password is incorrect
   * generate access and refresh token
   * update refresh token in user's document
   * set access and refresh token in http cookies
   * send success response
   *
   */

  const { email, password } = req.body;

  if (areFieldsEmpty([email, password])) {
    throw new ApiError(400, apiResponseMessages.common.emptyField);
  }

  if (!isEmailValid(email)) {
    throw new ApiError(
      400,
      apiResponseMessages.common.invalidField("email", "email")
    );
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, apiResponseMessages.auth.login.userDoesNotExist);
  }

  const isPassCorrect = await isPasswordCorrect(password, user?.password);

  if (!isPassCorrect) {
    throw new ApiError(401, apiResponseMessages.auth.login.incorrectPassword);
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
    user?._id
  );
  user.refreshToken = refreshToken;

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, loggedInUser, "User logged in successfully"));
});

export const logoutHandler = asyncHandler(async (req, res) => {
  /**
   * -------------------- Logout flow --------------------
   *
   * {} <= req.body
   * clear refresh token from user's document
   * clear access and refresh token http cookies
   *
   *
   */
});

export const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.refreshToken;

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Unauthorized Request");
  }

  try {
    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );
    const user = await User.findById(decodedToken?._id);

    if (!user) {
      throw new ApiError(401, "Invalid Refresh token");
    }

    if (incomingRefreshToken !== user.refreshToken) {
      throw new ApiError(401, "Refresh token is expired or used");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id
    );
    
    const options = {
      httpOnly: true,
      secure: true,
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(new ApiResponse(200, "", "Access Token Refreshed"));
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid Refresh token");
  }
});

export const getUserData = asyncHandler(async (req, res) => {
  const user = req.user;

  let userData = User.findById(user._id).select("-password -refreshToken");

  return res.status(200).json(new ApiResponse(200, userData, "User data sent successfully"));
})

export const editUserData = asyncHandler(async (req, res) => {
  const {
    currency,
    fullname
  } = req.body;

  const user = await User.findById(req.user._id).select("-password -refreshToken");
  
  if(isFieldEmpty(currency)) {
    currency = (await Currency.findById(user?.currency)).currency;
  }

  let currencyDoc = await Currency.findOne({currency: currency})

  if(!currencyDoc) {
    currencyDoc = await Currency.create({
      currency
    })
  }

  user.currency = currencyDoc._id;

  if(isFieldEmpty(fullname)) {
    fullname = user?.fullname;
  }

  user.fullname = fullname;

  await user.save();

  const updatedUser = await User.findById(req.user._id).select("-password -refreshToken");

  return res.status(204).json(new ApiResponse(204, updatedUser, "User data updated successfully"));
})
