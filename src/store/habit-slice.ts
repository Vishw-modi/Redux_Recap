import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Habit {
    id: string,
    name: string,
    frequency: "Daily" | "Weekly",
    completedDates: string[],
    createdAt: string
}

interface HabitState {
    habits: Habit[]
}

const initialState:HabitState = {
    habits: []
}

const habitSlice = createSlice({
    name:"habits",
    initialState,
    reducers: {
        addHabit: (state, action:PayloadAction<{name: string, frequency: "Daily" | "Weekly"}>) =>{
            const newHabit:Habit = {
                id: crypto.randomUUID(),
                name: action.payload.name,
                frequency: action.payload.frequency,
                completedDates: [],
                createdAt: new Date().toISOString()
            }

            state.habits.push(newHabit)
        },
        deleteHabit: (state, actions:PayloadAction<{id:string}>) => {
            state.habits = state.habits.filter((habit) => habit.id != actions.payload.id)
        },
        toggleHabit: (state, action:PayloadAction<{id: string, date: string}>) => {
            const habit = state.habits.find((h)=> h.id === action.payload.id) 
            if(!habit) {
                throw new Error("The habit not Found")
            }

            if(habit){
                const index = habit.completedDates.indexOf(action.payload.date)
                if(index > -1) {
                    habit.completedDates.splice(index,1)
                }
                else {
                    habit.completedDates.push(action.payload.date)
                }
            }

        }
    }
})

export const {addHabit, deleteHabit, toggleHabit} = habitSlice.actions

export default habitSlice.reducer