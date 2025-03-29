import React from "react";
import { useRouter } from "next/router";
import withAuth from "../../hoc/withAuth";
import ProfileTemplate from "@/components/templates/profile-template";
import { PageTransition } from "@/components/layouts/page-transition";
import Head from "next/head";
import { useAuth } from "@/context/authContext";
// import { checkToken } from "@/server-functions/checkToken";
// import { GetServerSideProps } from "next";

// display only for logged in users
// NOTE: Please add a loader


const UserProfile = () => {
  const router = useRouter();
  const { id } = router.query as { id: string };

  const { userProfileData } = useAuth();

  return (
    <>
      <Head>
        <title>Profile page: {userProfileData?.firstName}</title>
      </Head>
      {id && (
        <PageTransition>
          <ProfileTemplate id={id} />
        </PageTransition>
      )}
    </>
  );
};

// export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(UserProfile, ["user", "admin"]);
