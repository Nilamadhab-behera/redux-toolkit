import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../store";
import { increment, decrement, changeCounterValue } from "../../features/counter/counterSlice";
import UserProfile from "./UserProfile";

const ReduxToolKitHome = () => {
    const dispatch = useDispatch<AppDispatch>();

    const counter = useSelector((state: RootState) => state.counter.counter);

    const [value, setValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

        // Allow only digits
        if (!/^\d*$/.test(inputValue)) return;

        setValue(inputValue);
    };

    const handleUpdateCounter = () => {
        dispatch(changeCounterValue(Number(value || 0)));
        setValue("");
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                width: "300px",
            }}
        >
            <h1>Counter: {counter}</h1>

            <button onClick={() => dispatch(increment())}>
                Increment
            </button>

            <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>

            <input
                type="text"
                placeholder="Enter counter value"
                value={value}
                onChange={handleChange}
            />

            <button onClick={handleUpdateCounter}>
                Change Counter Value
            </button>
            <UserProfile />
        </div>
    );
};

export default ReduxToolKitHome;