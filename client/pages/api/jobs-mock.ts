// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { JobCardMockData } from "@/components/organisms/job-card/JobCard.mock";
import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = ReadonlyArray<JobCardDataProps>

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {  
  res.status(200).json([...JobCardMockData]);
}
