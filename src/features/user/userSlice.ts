import { createSlice } from '@reduxjs/toolkit';
import type { UserProfile } from '../../types/user';
import { fetchUserById } from './userThunk';

const initialState: UserProfile = {
    user: null,
    loading: false,
    error: null
};

const userSlice = createSlice({
    name: 'user',
    initialState: initialState,
    reducers: {},
    extraReducers: function (builder) {
        builder.addCase(fetchUserById.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchUserById.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
        });
        builder.addCase(fetchUserById.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    },
});

export const { } = userSlice.actions;

export default userSlice.reducer;