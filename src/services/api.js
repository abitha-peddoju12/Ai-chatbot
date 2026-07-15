import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-chatbot-gemini-production.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendMessage = async (message) => {
  try {
    const response = await api.post("/chat", {
      message,
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: "Unable to connect to the server.",
    };
  }
};