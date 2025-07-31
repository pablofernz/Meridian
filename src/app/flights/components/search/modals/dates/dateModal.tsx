"use client";
import ReactDOM from "react-dom";
import style from "./dateModal.module.scss";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useOutsideClick } from "@/app/flights/handlers/outsideClick";
import dayjs, { Dayjs } from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { IFlightData } from "@/app/flights/interfaces/flightData";
import { ThemeProvider, createTheme } from "@mui/material/styles";

interface DateModalProps {
  close: () => void;
  mode: "depart" | "return" | null;
  flightData: IFlightData;
  setFlightData: React.Dispatch<React.SetStateAction<IFlightData>>;
}

export default function DateModal({
  close,
  mode,
  
  setFlightData,
}: DateModalProps) {
  const [tempDate, setTempDate] = useState<Dayjs | null>(dayjs());

  const handlerDateChange = () => {
    if (tempDate) {
      setFlightData((prev) => ({
        ...prev,
        [mode === "depart" ? "departure_date" : "return_date"]:
          tempDate.format("YYYY-MM-DD"),
        [mode === "depart" ? "departure_date_string" : "return_date_string"]:
          tempDate.format("MMM DD YYYY"),
      }));
    }
    close();
  };

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
    },
  });
  const calendarContainer = useRef<HTMLDivElement | null>(null);
  useOutsideClick(calendarContainer, () => {
    close();
  });

  // Document is not defined - Portal fix error
  if (typeof document === "undefined") return null;

  return ReactDOM.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.5 } }}
      className={style.container}
    >
      <motion.div
        initial={{ y: "50vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ opacity: 1, y: "50vh" }}
        transition={{ duration: 1, ease: "anticipate" }}
        className={style.calendarContainer}
        ref={calendarContainer}
      >
        <p>SELECT DEPART DATE</p>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <ThemeProvider theme={darkTheme}>
            <StaticDatePicker
              displayStaticWrapperAs="mobile"
              minDate={dayjs()}
              onChange={(newValue) => setTempDate(newValue)}
              onAccept={handlerDateChange}
              slotProps={{
                actionBar: {
                  actions: ["accept"], // solo el botón OK
                },
              }}
              slots={{
                toolbar: () => null,
              }}
            />
          </ThemeProvider>
        </LocalizationProvider>
      </motion.div>
    </motion.div>,
    document.body
  );
}
