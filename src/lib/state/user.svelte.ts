import { getContext, setContext } from 'svelte';

export type User = {
    id?: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
} | null;

export class UserState {
    user: User = $state(null);
    initials = $derived.by(() => {
        if (!this.user?.name) return '';

        return this.user.name
            .split(' ')
            .map(word => word.charAt(0).toUpperCase())
            .join('')
            .slice(0, 2);
    });

    constructor(data: User) {
        this.user = data;
    }

    setUser(data: User) {
        this.user = data;
    }

    async signOut() {
        const response = await fetch("/api/auth/logout", { method: "POST" });
        if (!response.ok) {
            throw new Error("Kirjautuminen ulos epäonnistui.");
        }

        this.user = null;
    }
}

const USER_KEY = Symbol('USER');
export const userState = new UserState(null);

export function setUserState(data: User) {
    userState.setUser(data);
    return setContext(USER_KEY, userState);
}

export function getUserState() {
    return getContext<UserState>(USER_KEY) ?? userState;
}
