import { baseURL } from "@/utils/constant";

export async function getDataSingleJobData(id: string) {
  let token = localStorage.getItem("accessToken");

  const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
    method: "GET",
    headers: {
      "Content-type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    credentials: "include",
  });

  if(!response.ok) {
    throw new Error('Forbidden!!!')
  }

  const responseData = await response.json();


  return responseData;
}
