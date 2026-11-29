import type { Middleware } from "@reduxjs/toolkit";

// Based on currying
export const loggerMiddleware: Middleware = (store) => (next) => (action) => {
    // Before Action Reaching The Reducer
    console.log("Before: ", store.getState().user);
    console.log("Action: ", action);

    let result = next(action);

    // After Reducer Has Update The State
    console.log("After: ", store.getState().user);

    return result;
}