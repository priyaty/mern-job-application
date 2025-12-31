// Works with http-only cookies, not authorization token

import { GetServerSidePropsContext, GetServerSidePropsResult } from 'next';
import { parse } from 'cookie';

// type WithNoAuthOptions = {
//   redirectTo: string;
// };

export default function withNoAuth(
  getServerSidePropsFunc: (context: GetServerSidePropsContext) => Promise<GetServerSidePropsResult<any>>,
//   options: WithNoAuthOptions
) {
  return async function (context: GetServerSidePropsContext) {
    const cookies = context.req.headers.cookie;
    const token = cookies ? parse(cookies).token : null;

    // const authorizationHeader = context.req.headers.authorization;
    // const token = authorizationHeader ? authorizationHeader.split(" ")[1] : null;

    // ✅ If token exists, redirect to specified page
    if (token) {
      return {
        redirect: {
        //   destination: options.redirectTo,
          destination: '/home',
          permanent: false,
        },
      };
    }

    // ✅ Otherwise, run the page's getServerSideProps
    return getServerSidePropsFunc(context);
  };
}
