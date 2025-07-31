"use client";

import style from "./page.module.scss";
import { motion } from "motion/react";
import { meridianLogo } from "./handlers/logo";
import NavBar from "./components/navBar/navBar";
import SearchComponent from "./components/search/search";

export default function Home() {
  return (
    <div className={style.page}>
      {/* <motion.div
        initial={{ y: "-10svh" }}
        animate={{ y: "-120svh" }}
        transition={{ duration: 1.5, ease: "anticipate", delay: 1 }}
        className={style.loader}
      >
        {meridianLogo("100", "100", "rgb(247, 247, 242)")}
      </motion.div> */}

      <NavBar />

      <main>
        <SearchComponent />

        <div className={style.text}>
          <p>
            Travel light. <br />
            Search faster.
          </p>

          {/* <div className={style.stickerLayersContainer}>
            <img
              className={style.stickerLayer1}
              src="https://res.cloudinary.com/dnrprmypf/image/upload/v1753843262/Projects%20Images/Meridian/Utils/layer1_bsz3r2.png"
              alt=""
            />
            <img
              className={style.stickerLayer2}
              src="https://res.cloudinary.com/dnrprmypf/image/upload/v1753843261/Projects%20Images/Meridian/Utils/layer2_s6mqai.png"
              alt=""
            />
          </div> */}
        </div>

        <div className={style.footer}>
          <div className={style.destinationSection}>
            <button>Istanbul</button>
            <button>Amsterdam</button>
            <button>Buenos Aires</button>
            <button>Marrakech</button>
            <span className={style.hotIndicator}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                height="30"
                width="30"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
                />
              </svg>
            </span>
          </div>

          <div className={style.imagesSection}>
            <img
              src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt=""
            />
            <p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                height="16"
                width="16"
              >
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
              Istanbul, Turkey
            </p>
          </div>

          <div className={style.shortTextSection}>
            <p>IN PARTNERSHIP WITH</p>

            <div className={style.airlinesContainer}>
              <div className={style.wrapper}>
                <img
                  src="https://logodownload.org/wp-content/uploads/2018/02/emirates-logo-1.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
