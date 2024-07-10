// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { JobCardDataProps } from "@/components/organisms/job-card";
import { JobCardMockData } from "@/components/organisms/job-card/JobCard.mock";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = ReadonlyArray<JobCardDataProps>

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {  
  res.status(200).json([...JobCardMockData]);
}
