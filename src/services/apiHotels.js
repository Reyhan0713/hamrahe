import axios from "axios";

export async function getHotels() {
  const { data } = await axios.get("http://localhost:5000/hotels");
  return data;
}
