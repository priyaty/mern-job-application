import { GetServerSidePropsContext } from 'next';
import { parse } from 'cookie';

type TokenResponse = {
  isTokenValid: boolean;
};

export async function checkToken(context: GetServerSidePropsContext): Promise<{ props: TokenResponse }> {
  const cookies = context.req.headers.cookie;
  const isTokenValid = cookies ? true : false;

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
