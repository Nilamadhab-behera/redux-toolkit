import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CounterProps } from "../../types/counter";

const initialState: CounterProps = {
    counter: 0,
};

export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: function(state) {
            state.counter++;
        },

        decrement: function(state) {
            if (state.counter > 0) {
                state.counter--;
            }
        },

        changeCounterValue: function(state, action: PayloadAction<number>) {
            state.counter = action.payload;
        },
    },
});

export const { increment, decrement, changeCounterValue } = counterSlice.actions;

export default counterSlice.reducer;