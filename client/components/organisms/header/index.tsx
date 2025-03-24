import Link from "next/link";
import styles from "./Header.module.scss";

import React, { useRef, useState } from "react";
import { useAuth } from "@/context/authContext";
import useOutsideClick from "@/hook/useOutsideClick";
import { classNames } from "@/utils/class-names";
import { useRouter } from "next/router";
import { HeaderLinks } from "./Header.data";
import Button from "@/components/molecules/button";

const Header = () => {
  const menuWrapperRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const router = useRouter();

  const toggleMenu = () => {
    setIsOpen((prevState) => !prevState);
  };

  const closeMenu = () => setIsOpen(false);

  useOutsideClick(menuWrapperRef, closeMenu, isOpen);

  return (
    <header className={styles.wrapper}>
      <div className={styles['header-wrapper']}>
        <Link href={"/job-listing"} className={styles["logo-link"]}>
          Jobsy
        </Link>
        {user ? (
          <div
            className={classNames(
              `${styles["menu-wrapper"]} ${isOpen ? styles["is-open"] : ""}`
            )}
            ref={menuWrapperRef}
          >
            <button
              className={styles["hamburger-button"]}
              type="button"
              onClick={toggleMenu}
            >
              H
            </button>
            <ul className={styles["hamburger-menu"]}>
              {HeaderLinks.map(({ link, copy, type, userType }) => {
                return (
                  <li key={copy} className={styles["list-item"]}>
                    {type !== "button" && link && (
                      <Link
                        href={type === "userId" ? `${link}/${user.id}` : link}
                        className={classNames(
                          `${styles["nav-button"]} ${
                            router.pathname === link ? styles["is-active"] : ""
                          }`
                        )}
                        onClick={closeMenu}
                      >
                        {copy}
                      </Link>
                    )}
                    {type === "button" && (
                      <button onClick={logout} className={styles["nav-button"]}>
                        {copy}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <>
            {router.pathname !== "/job-listing" && (
              <Link href="/job-listing" className={styles["link-button"]}>
                View Jobs
              </Link>
            )}
            {router.pathname === "/job-listing" && (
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
