import { render, screen } from "@testing-library/react";
import Calendar from "./calender";

describe("Calendar Component", () => {
  test("renders month and year correctly", () => {
    const date = new Date("2022-03-10");
    render(<Calendar date={date} />);
    expect(screen.getByText("March")).toBeInTheDocument();
    expect(screen.getByText("2022")).toBeInTheDocument();
  });
  
  test("highlights the selected date", () => {
    const date = new Date("2022-03-10");
    render(<Calendar date={date} />);
    const selectedDay = screen.getByText("10");
    expect(selectedDay).toHaveClass("today");
  });
});
