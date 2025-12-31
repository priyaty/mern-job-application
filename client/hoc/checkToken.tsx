// Works only with http-only cookies, not authorization headers

import { GetServerSidePropsContext } from 'next';

type TokenResponse = {
  isTokenValid: boolean;
};

export async function checkToken(context: GetServerSidePropsContext): Promise<{ props: TokenResponse }> {
  const cookies = context.req.headers.cookie;
  const isTokenValid = cookies ? true : false;

  // console.log('cookies', cookies)
  // console.log('isTokenValid', isTokenValid)

  if (!isTokenValid) {
    return {
      props: {
        isTokenValid: false,
      },
    };
  }

  return {
    props: {
      isTokenValid
    },
  };
}
