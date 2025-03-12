import { baseURL } from "@/utils/constant";
import axios from "axios";

export async function getDataSingleUserData(id: string) {
    const res = await axios.get(`${baseURL}/api/v1/user/user-profile/${id}`);
    return res.data;
  }