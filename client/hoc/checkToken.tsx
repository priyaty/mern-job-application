import { GetServerSidePropsContext } from 'next';

type TokenResponse = {
  isTokenValid: boolean;
  tokenValue?: boolean;
  token?: string;
};

export async function checkToken(context: GetServerSidePropsContext): Promise<{ props: TokenResponse }> {
  // const cookies = context.req.headers.cookie;
  console.log('CHECK TOKEN');
  // const cookies = context.req.headers.authorization;
  // const isTokenValid = cookies ? true : false;
  const token = context.req.headers.authorization;

  // if (!token) {
  //   return {
  //     props: {
  //       isTokenValid: !!token,
  //     },
  //   };
  // }

  return {
    props: {
      isTokenValid: !!token,
      tokenValue: true,
      token
    },
  };
}
