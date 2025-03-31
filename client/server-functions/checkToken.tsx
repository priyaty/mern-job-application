// Works only with http-only cookies, not with authorization headers

import jwt from "jsonwebtoken";
import * as cookie from 'cookie';
import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";

type TokenResponse = {
  isTokenValid: boolean;
};

export async function checkToken(
  context: GetServerSidePropsContext,
): Promise<GetServerSidePropsResult<TokenResponse>> {

  const { req, resolvedUrl } = context;
  const cookies = req.headers?.cookie;

  // const noRedirectPage = '/job-listing';
  const noRedirectPage = '/';

  if (!cookies) {
    if(resolvedUrl === noRedirectPage){
      return Promise.resolve({ props: { isTokenValid: false } });
    }

    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
      props: { isTokenValid: false }
    });
  }
  const parsedCookies = cookie.parse(cookies);
  const token = parsedCookies?.token;

  if (!token) {
    if(resolvedUrl === noRedirectPage){
      return Promise.resolve({ props: { isTokenValid: false } });
    }

    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
      props: { isTokenValid: false }
    });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET as string);
    return Promise.resolve({ props: { isTokenValid: true } });
  } catch {
    if(resolvedUrl === noRedirectPage){
      return Promise.resolve({ props: { isTokenValid: false } });
    }
    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
      props: { isTokenValid: false }
    });
  }
}
