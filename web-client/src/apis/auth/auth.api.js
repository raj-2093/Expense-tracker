import { axiosInstance } from "..";
import { apiEndpoints } from "../../utils/ApiEndpoints";
import { asyncHandler } from "../../utils/asyncHandler";

/**
 * Login user API call
 * @param {string} email
 * @param {string} password
 */

const login = asyncHandler(async (data) => {
  console.log(`rj_ auth.api.js > login`);
  // Validate userId, password
  let res;
  res = await axiosInstance.post(apiEndpoints.auth.login, {
    email: data?.email,
    password: data?.password,
  });
  return res;
});

/**
 * Register User API call
 * @param {string} fullName
 * @param {string} email
 * @param {string} userName
 * @param {string} password
 * @returns
 */
const registerUser = asyncHandler(async (data) => {
  // validate fullName, email, password
  let res;
  res = await axiosInstance.post(apiEndpoints.auth.signup, {
    fullName: data?.fullName,
    email: data?.email,
    userName: data?.userName,
    password: data?.password,
  });
  return res;
});

const logout = asyncHandler(async () => {
  let res = "";
  res = await axiosInstance.post(apiEndpoints.auth.logout);
  return res;
});

const refreshAccessToken = asyncHandler(async () => {
  let res = "";
  res = axiosInstance.post(apiEndpoints.auth.refreshAccessToken);

  return res;
})

export { login, registerUser, logout };
