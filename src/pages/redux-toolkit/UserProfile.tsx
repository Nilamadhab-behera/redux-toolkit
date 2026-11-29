import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchUserById } from "../../features/user/userThunk";

const UserProfile = () => {
    const dispatch = useAppDispatch();

    const user = useAppSelector((state) => state.user.user);
    const loading = useAppSelector((state) => state.user.loading);
    const error = useAppSelector((state) => state.user.error);

    const [userId, setUserId] = useState(1);

    const handleFetchUser = () => {
        dispatch(fetchUserById({ id: userId }));
    };

    return (
        <div style={{ padding: "20px", maxWidth: "500px" }}>
            <h1 className="bg-green-400">Fetch User By Redux Toolkit Thunk</h1>

            <div style={{ display: "flex", gap: "10px" }}>
                <input
                    type="number"
                    min={1}
                    value={userId}
                    onChange={(e) => setUserId(Number(e.target.value))}
                />

                <button onClick={handleFetchUser}>
                    Fetch User
                </button>
            </div>

            <hr />

            {loading && <p>Loading...</p>}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {user && (
                <pre>{JSON.stringify(user, null, 2)}</pre>
            )}
        </div>
    );
};

export default UserProfile;