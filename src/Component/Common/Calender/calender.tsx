import React from "react";
import {CalendarWrapper} from "./calenderStyle";

interface CalendarProps {
  date: Date;
}


const Calendar: React.FC<CalendarProps> = ({ date }) => {
  const monthNames : { [key: number] : String }= {
    0: "January",
    1: "February",
    2: "March",
    3: "April",
    4: "May",
    5: "June",
    6: "July",
    7: "August",
    8: "September",
    9: "October",
    10: "November",
    11: "December"
  };
const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDate = date.getDate();
  return (
    <CalendarWrapper>
      <div className="first-row">
          <span className="month">{monthNames[month]}</span>
          <span className="year">{year}</span>
      </div>
       
      <div className="days-of-week">
        {daysOfWeek.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {[...Array(31)].map((_, index) => (
          <div
            key={index}
            className={`day ${index + 1 === selectedDate ? "today" : ""} `}
          >
            {index + 1 }
          </div>
        ))}
      </div>
    </CalendarWrapper>
  );
};

export default Calendar;
