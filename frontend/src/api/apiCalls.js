import axios from "axios";
import config from "../config.js";
const register = async (data) => {
  try {
    const apiUrl = config.apiUrl;

    const result = await axios.post(`${apiUrl}/register`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (result?.status === 200) {
      return result.data;
    } else {
      throw new Error("Something went wrong with the registration.");
    }
  } catch (error) {
    const message =
      error?.response?.data?.error || error.message || "Registration failed";
    console.error("Register error:", message);
    throw new Error(message);
  }
};

export default { register };
