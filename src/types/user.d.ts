export interface User {
    id: number;
    name: string;
    email: string;
}

export interface UserProfile {
    loading: boolean;
    user: User | null;
    error: string | null;
}