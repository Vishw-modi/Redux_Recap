import { Container, Typography } from "@mui/material";
import store from "./store/store";
import { Provider } from "react-redux";
import AddHabitForm from "./components/Add-habit-from";
import HabitList from "./components/Habit-list";

function App() {
  return (
    <Provider store={store}>
      <Container>
        <Typography component={"h1"} variant="h2" align="center">
          Habits
        </Typography>
        <AddHabitForm />
        <HabitList />
      </Container>
    </Provider>
  );
}

export default App;
