import jwt from "jsonwebtoken";
import * as cookie from 'cookie';
import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";

type TokenResponse = {
  isTokenValid: boolean;
};

export async function checkToken(
  context: GetServerSidePropsContext
): Promise<GetServerSidePropsResult<TokenResponse>> {
  // const cookies = context.req.headers.cookie;
  // const isTokenValid = cookies ? true : false;

  // if (!isTokenValid) {
  //   return {
  //     props: {
  //       isTokenValid: false,
  //     },
  //   };
  // }

  // return {
  //   props: {
  //     isTokenValid
  //   },
  // };

  const { req } = context;
  // const cookies = req.headers.cookie || '';
  // const parsedCookies = cookie.parse(cookies);
  // const token = parsedCookies.token;
  const cookies = req.headers?.cookie;

  if (!cookies) {
    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
    });
  }
  const parsedCookies = cookie.parse(cookies);
  const token = parsedCookies?.token;

  if (!token) {
    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
    });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET as string);
    return Promise.resolve({ props: { isTokenValid: true } });
  } catch {
    return Promise.resolve({
      redirect: { destination: "/login", permanent: false },
    });
  }
}

// export async function checkToken(context: GetServerSidePropsContext): Promise<GetServerSidePropsResult<{ user: User }>> {
