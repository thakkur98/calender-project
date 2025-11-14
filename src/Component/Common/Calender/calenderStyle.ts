import styled from "styled-components";

export const CalendarWrapper = styled.div`
  width: 300px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #2F4F4F;
  text-align: center;

  .first-row {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
    color: #A9A9A9;
    .month{
      margin-right: 20px;
    }
  }

  .days-of-week {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    color: #A9A9A9;
   
    margin-bottom: 10px;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 3px;
  }

  .day {
    font-size: 16px;    
    text-align: center;
    color: #A9A9A9;;
  }
  .empty {
    color: transparent;
  }
  .today {
    background: #A9A9A9;
    color: #2F4F4F;
    font-weight: 300;
  }
`;