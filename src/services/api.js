import axios from "axios";

const API_URL = "https://api.freeapi.app/api/v1/public/meals";

export const getMeals = async (page = 1, limit = 10) => {
  const response = await axios.get(API_URL, {
    params: { page, limit },
  });

  return response.data.data.data;
};