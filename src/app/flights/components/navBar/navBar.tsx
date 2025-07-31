"use client";
import { useState } from "react";
import style from "./navBar.module.scss";
import { motion } from "motion/react";
import { meridianLogo } from "../../handlers/logo";

export default function NavBar() {
  enum OptionsToChose {
    FLIGHTS = "flights",
    HOTELS = "hotels",
    CAR_HIRE = "carHire",
  }
  const [optionChosed, setOptionChosed] = useState<OptionsToChose>(
    OptionsToChose.FLIGHTS
  );

  return (
    <header className={style.navbar}>
      <div className={style.logoContainer}>
        {meridianLogo("30", "30", "rgb(39, 37, 12)")}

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
  );
}
