import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState, type FormEvent } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addHabit } from "../store/habit-slice";

const AddHabitForm: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [frequency, setFrequency] = useState<"Daily" | "Weekly">("Daily");
  const dispatch = useDispatch<AppDispatch>();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim()) {
      dispatch(addHabit({ name: name.trim(), frequency }));
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label="Habit Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Habit Name"
          fullWidth
        />

        <FormControl fullWidth>
          <InputLabel>Frequency</InputLabel>
          <Select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as "Daily" | "Weekly")}
          >
            <MenuItem value="Daily">Daily</MenuItem>

            <MenuItem value="Weekly">Weekly</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Add Habit
        </Button>
      </Box>
    </form>
  );
};

export default AddHabitForm;
