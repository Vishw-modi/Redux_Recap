import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  LinearProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DeleteIcon from "@mui/icons-material/Delete";
import { deleteHabit, toggleHabit, type Habit } from "../store/habit-slice";

const HabitList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { habits } = useSelector((state: RootState) => state.habits);

  const today = new Date().toISOString().split("T")[0]; // Format: YYYY-MM-DD

  function getStreak(habit: Habit) {
    let streak = 0;
    const currentDate = new Date();

    while (true) {
      const todayDate = currentDate.toISOString().split("T")[0];
      if (habit.completedDates.includes(todayDate)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Stack spacing={2}>
        {habits.map((habit) => {
          const isCompletedToday = habit.completedDates.includes(today);

          return (
            <Card key={habit.id} variant="outlined">
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="h6">{habit.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Frequency: {habit.frequency}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                      onClick={() => {
                        dispatch(
                          toggleHabit({
                            id: habit.id,
                            date: today,
                          })
                        );
                      }}
                      variant={isCompletedToday ? "contained" : "outlined"}
                      color="success"
                      startIcon={
                        isCompletedToday ? (
                          <CheckCircleIcon />
                        ) : (
                          <CheckCircleOutlineIcon />
                        )
                      }
                    >
                      {isCompletedToday ? "Completed" : "Mark as Complete"}
                    </Button>

                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => {
                        dispatch(deleteHabit({ id: habit.id }));
                      }}
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Streak: {getStreak(habit)} days
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={(getStreak(habit) / 30) * 100}
                    sx={{ mt: 1 }}
                    color="info"
                  />
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
};

export default HabitList;
