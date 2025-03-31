import Link from "next/link";
import styles from "./Header.module.scss";

import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/authContext";
import useOutsideClick from "@/hook/useOutsideClick";
import { classNames } from "@/utils/class-names";
import { useRouter } from "next/router";
import { HeaderLinks } from "./Header.data";
import Button from "@/components/molecules/button";
import Visual from "@/components/molecules/visual";
import SvgIcon from "@/components/atoms/svg-icon";

const Header = () => {
  const menuWrapperRef = useRef<HTMLDivElement>(null);
  const { user, logout, userProfileData, isTokenValid } = useAuth();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const router = useRouter();

  const toggleMenu = () => {
    setIsOpen((prevState) => !prevState);
  };

  const closeMenu = () => setIsOpen(false);

  useOutsideClick(menuWrapperRef, closeMenu, isOpen);

  useEffect(() => {
    if(userProfileData === null){
      closeMenu();
    }
  }, [userProfileData]);

  return (
    <header className={styles.wrapper}>
      <div className={styles['header-wrapper']}>
        {/* <Link href={"/job-listing"} className={styles["logo-link"]}> */}
        <Link href={"/"} className={styles["logo-link"]}>
          Jobsy
        </Link>
        {(user && isTokenValid) ? (
          <div
            className={classNames(
              `${styles["menu-wrapper"]} ${isOpen ? styles["is-open"] : ""}`
            )}
            ref={menuWrapperRef}
          >
            <Link href={`/user-profile/${user.id}`} className={styles['greeting-block']}>
              Hey! {userProfileData?.firstName}
              <Visual src={'/wave-hand.png'} alt="wave" fill className={styles['wave-image']} sizes="20" />
            </Link>
            <button
              className={styles["hamburger-button"]}
              type="button"
              onClick={toggleMenu}
            >
              <SvgIcon name="hamburger" className={styles['hamburger-icon']} />
            </button>
            <ul className={styles["hamburger-menu"]}>
              {HeaderLinks.map(({ link, copy, type, userType }) => {
                 if(type !== "button" && link && userType.includes(user.userType)){

                  let activeClass = type === 'userId' ?
                  (router.pathname.includes('user-profile') && link.includes('user-profile') ? styles['is-active'] : '')
                  : (!router.pathname.includes('user-profile') && router.pathname === link ? styles["is-active"] : "")

                   return (
                    <li key={copy} className={styles["list-item"]}>
                       {(
                         <Link
                           href={type === "userId" ? `${link}/${user.id}` : link}
                           className={classNames(
                             `${styles["nav-button"]} ${activeClass}`
                           )}
                           onClick={closeMenu}
                         >
                           {copy}
                         </Link>
                       )}
                     </li>
                   );
                 }

                 if(type === "button") {
                    return (
                      <li key={copy} className={styles["list-item"]}>
                        <button onClick={logout} className={styles["nav-button"]}>
                          {copy}
                        </button>
                      </li>
                    )
                 }
              })}
            </ul>
          </div>
        ) : (
          <>
            {/* {router.pathname !== "/job-listing" && ( */}
            {router.pathname !== "/" && (
              // <Link href="/job-listing" className={styles["link-button"]}>
              <Link href="/" className={styles["link-button"]}>
                View Jobs
              </Link>
            )}
            {/* {router.pathname === "/job-listing" && ( */}
            {router.pathname === "/" && (
              <div className={styles["user-actions"]}>
                <Button
                  className={styles["action-button"]}
                  href="/login"
                >
                  Login
                </Button>
                <Button
                  className={styles["action-button"]}
                  href="/register"
                  theme="bordered"
                >
                  Signup
                  </Button>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
