const API_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : "https://ai-chatbot-5oyz.onrender.com";

export default API_URL;