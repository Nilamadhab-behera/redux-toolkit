import { createAsyncThunk } from "@reduxjs/toolkit";

interface FetchUserPayload {
    id: number;
}

export const fetchUserById = createAsyncThunk("user/fetchUserById", async (payload: FetchUserPayload, { signal, rejectWithValue }) => {
    try {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${payload.id}`, {
            signal: signal
        });
        if (!response.ok) throw new Error("Failed To Fetch User");
        let result = await response.json();
        return result;
    } catch (error: any) {
        console.log(error);
        return rejectWithValue(error.message);
    }
});