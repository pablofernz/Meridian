"use client";

import Image from "next/image";
import style from "./page.module.scss";
import { motion } from "motion/react";
import { useState } from "react";

export default function Home() {
  enum OptionsToChose {
    FLIGHTS = "flights",
    HOTELS = "hotels",
    CAR_HIRE = "carHire",
  }
  const [optionChosed, setOptionChosed] = useState<OptionsToChose>(
    OptionsToChose.FLIGHTS
  );

  return (
    <div className={style.page}>
      <motion.div
        initial={{ y: "-10svh" }}
        animate={{ y: "-120svh" }}
        transition={{ duration: 1.5, ease: "anticipate", delay: 1 }}
        className={style.loader}
      >
        <Image
          src="/meridianLogo.png"
          alt="Logo"
          className={style.logo}
          width={100}
          height={100}
          priority
          style={{ filter: "invert(1)" }}
        />
      </motion.div>

      <header>
        <div className={style.logoContainer}>
          <Image
            src="/meridianLogo.png"
            alt="Logo"
            className={style.logo}
            width={30}
            height={30}
            priority
          />
          <p>Meridian</p>
        </div>

        <div className={style.buttonsContainer}>
          <button
            onClick={() => {
              setOptionChosed(OptionsToChose.FLIGHTS);
              setTimeout(() => {
                setOptionChosed(OptionsToChose.FLIGHTS);
              }, 1000);
            }}
          >
            FLIGHTS
            {optionChosed === OptionsToChose.FLIGHTS && (
              <motion.span layoutId="dotIndicator" />
            )}
          </button>

          <button
            onClick={() => {
              setOptionChosed(OptionsToChose.HOTELS);
              setTimeout(() => {
                setOptionChosed(OptionsToChose.FLIGHTS);
              }, 1000);
            }}
          >
            HOTELS
            {optionChosed === OptionsToChose.HOTELS && (
              <motion.span layoutId="dotIndicator" />
            )}
          </button>

          <button
            onClick={() => {
              setOptionChosed(OptionsToChose.CAR_HIRE);
              setTimeout(() => {
                setOptionChosed(OptionsToChose.FLIGHTS);
              }, 1000);
            }}
          >
            CAR HIRE
            {optionChosed === OptionsToChose.CAR_HIRE && (
              <motion.span layoutId="dotIndicator" />
            )}
          </button>
        </div>
      </header>

      <main>
        <header className={style.searchComponent}>
          <div className={style.fromToContainer}>
            <div className={style.ubicationContainer}>
              <span>FROM</span>
              <p>Amsterdam, AMS</p>
              <button className={style.openDropdownButton}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  height="20"
                  width="20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
            </div>

            <button className={style.invertButton}>
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="0"
                viewBox="0 0 24 24"
                height="35"
                width="35"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.99255 12.9841C4.44027 12.9841 3.99255 13.4318 3.99255 13.9841C3.99255 14.3415 4.18004 14.6551 4.46202 14.8319L7.14964 17.5195C7.54016 17.9101 8.17333 17.9101 8.56385 17.5195C8.95438 17.129 8.95438 16.4958 8.56385 16.1053L7.44263 14.9841H14.9926C15.5448 14.9841 15.9926 14.5364 15.9926 13.9841C15.9926 13.4318 15.5448 12.9841 14.9926 12.9841L5.042 12.9841C5.03288 12.984 5.02376 12.984 5.01464 12.9841H4.99255Z"
                  fill="currentColor"
                ></path>
                <path
                  d="M19.0074 11.0159C19.5597 11.0159 20.0074 10.5682 20.0074 10.0159C20.0074 9.6585 19.82 9.3449 19.538 9.16807L16.8504 6.48045C16.4598 6.08993 15.8267 6.08993 15.4361 6.48045C15.0456 6.87098 15.0456 7.50414 15.4361 7.89467L16.5574 9.01589L9.00745 9.01589C8.45516 9.01589 8.00745 9.46361 8.00745 10.0159C8.00745 10.5682 8.45516 11.0159 9.00745 11.0159L18.958 11.0159C18.9671 11.016 18.9762 11.016 18.9854 11.0159H19.0074Z"
                  fill="currentColor"
                ></path>
              </svg>
            </button>

            <div className={style.ubicationContainer}>
              <span>TO</span>
              <p>Istanbul, IST</p>
              <button className={style.openDropdownButton}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  height="20"
                  width="20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className={style.conditions}>
            <div className={style.tripTypeContainer}>
              <button
                style={{
                  backgroundColor: "rgb(39, 37, 12)",
                  color: "rgb(247, 247, 242)",
                }}
              >
                ROUND TRIP
              </button>
              <button>ONE WAY</button>
            </div>

            <div className={style.passagersContainer}>
              <span>1</span>
              <p>PASSAGERS</p>
            </div>
          </div>
          <div className={style.dateContainer}>
            <button>
              <span>DEPART</span>
              <p>12/08/2025</p>
            </button>
            <button>
              <span>RETURN</span>
              <p>19/08/2025</p>
            </button>
          </div>

          <button className={style.searchButton}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              height="20"
              width="20"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            SEARCH FLIGHTS
          </button>
        </header>

        <div className={style.text}>
          <p>
            Travel light. <br />
            Search faster.
          </p>
          <div className={style.stickerLayersContainer}>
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
          </div>
        </div>
        <div className={style.footer}>
          <div className={style.destinationSection}>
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
            <button>Istanbul</button>
            <button>Amsterdam</button>
            <button>Buenos Aires</button>
            <button>Marrakech</button>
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
