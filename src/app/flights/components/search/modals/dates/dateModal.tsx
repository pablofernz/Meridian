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

/**
 * DateModal component renders a calendar modal for users to select a date.
 * It handles outside clicks to close the modal.
 * It also fixes the hydratation issues by checking if the document is defined.
 * @param {{ close: () => void; mode: "depart" | "return" | null; setFlightData: React.Dispatch<React.SetStateAction<IFlightData>> }} props
 * @returns a portal with the calendar modal
 */

export default function DateModal({
  close,
  mode,
  setFlightData,
}: DateModalProps) {
  const [tempDate, setTempDate] = useState<Dayjs | null>(dayjs());
  const calendarContainer = useRef<HTMLDivElement | null>(null);
  const darkTheme = createTheme({ palette: { mode: "dark" } });

  useOutsideClick(calendarContainer, close);

  if (typeof document === "undefined") return null;

  const handleDateChange = (newValue: Dayjs | null) => {
    if (newValue) {
      setFlightData((prev) => ({
        ...prev,
        [mode === "depart" ? "date" : "return_date"]:
          newValue.format("YYYY-MM-DD"),
        [mode === "depart" ? "date_string" : "return_date_string"]:
          newValue.format("MMM DD YYYY"),
      }));
      close();
    }
  };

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
        <p>SELECT {mode === "return" ? "RETURN" : "DEPART"} DATE</p>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <ThemeProvider theme={darkTheme}>
            <StaticDatePicker
              displayStaticWrapperAs="desktop"
              minDate={dayjs()}
              onChange={setTempDate}
              onAccept={() => handleDateChange(tempDate)}
              slotProps={{ actionBar: { actions: ["accept"] } }}
              slots={{ toolbar: () => null }}
            />
          </ThemeProvider>
        </LocalizationProvider>
      </motion.div>
    </motion.div>,
    document.body
  );
}
