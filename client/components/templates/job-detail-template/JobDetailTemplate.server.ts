import { baseURL } from "@/utils/constant";
import axios from "axios";

export async function getDataSingleJobData(id: string) {
    const res = await axios.get(`${baseURL}/api/v1/jobs/${id}`);
    return res.data;
  }