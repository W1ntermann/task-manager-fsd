import {User} from "@/entities/user/model/types";

export const userApi = {
    getMe: async (): Promise<User> => {
        return {
            id: '1',
            email: 'user@example.com',
            name: 'John Doe',
            role: 'user'
        };
    }
};