import { baseURL } from "@/utils/constant";

export async function getDataSingleJobData(id: string) {
  const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
    method: "GET",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
  });

  const responseData = await response.json();

  if(!response.ok) {
    throw new Error('Forbidden!!!')
  }

  return responseData;
}
