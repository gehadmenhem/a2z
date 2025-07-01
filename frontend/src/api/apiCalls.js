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


const getAllinventory = async () => {
  try {
    const apiUrl = config.apiUrl;

    const result = await axios.get(`${apiUrl}/inventory`);

    if (result?.status === 200) {
      return result.data || [];
    } else {
      throw new Error("something went wrong while getting the inventory");
    }
  } catch (error) {
    const message =
      error?.response?.data?.error || error.message || "getting Inventory failed";
    console.error("gettin Inventory error:", message);
    throw new Error(message);
  }
};

const getinventoryImages = async (vin_number) => {
  try {
    const apiUrl = config.apiUrl;
console.log(vin_number)
    const result = await axios.post(`${apiUrl}/inventoryImages`,{vin_number:vin_number});

    if (result?.status === 200) {
      return result.data || [];
    } else {
      throw new Error("something went wrong while getting the inventory");
    }
  } catch (error) {
    const message =
      error?.response?.data?.error || error.message || "getting Inventory failed";
    console.error("gettin Inventory error:", message);
    throw new Error(message);
  }
};


const sendEmail = async (emailData) => {
  try {
    const apiUrl = config.apiUrl;
    const message = await axios.post(`${apiUrl}/sendEmail`, { emailData });
    if (message) {
      return message 
    }
    else {
       throw new Error('something went wrong while sending email please check all the required field and try agaian');

    }
    
  } catch (error) {
    const message =
      error?.response?.data?.error || error.message || "sending email failed failed";
    console.error("sending email error:", message);
    throw new Error(message);
  }
};




export default { register,getAllinventory,getinventoryImages,sendEmail };
