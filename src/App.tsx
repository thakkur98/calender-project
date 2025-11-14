import styled from "styled-components";
import Calendar from "./Component/Common/Calender/calender";
const App: React.FC = () => {
  return (
    <AppStyle>
     <Calendar date={new Date("2025-11-14")} />
    </AppStyle>
  );
};

export default App;

const AppStyle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;
