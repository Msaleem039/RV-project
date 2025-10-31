import { logout } from '@/store/slices/authSlice';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Cookies from 'js-cookie';

const baseQuery = fetchBaseQuery({
    prepareHeaders: async (headers, { getState }) => {
        try {
            let token = (getState() as any).auth?.token;
            // Only use js-cookie on client
            if (!token && typeof window !== 'undefined') {
                // @ts-ignore
                token = Cookies.get('token');
            }
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
                headers.set('accept', 'application/json');
            } else {
                headers.set('authorization', '');
            }
        } catch (err) {
            headers.set('authorization', '');
        }
        return headers;
    }
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
    ``
    let result = await baseQuery(args, api, extraOptions);
    // if (result.error && result.error.status == 401) {
    //     api.dispatch(logout());
    //     window.location.href = '/auth/login';
    // }
    return result;
};

export const SplitApiSettings = createApi({
    reducerPath: "api",
    // refetchOnMountOrArgChange: true,
    baseQuery: baseQueryWithReauth,
    endpoints: () => ({}),
    tagTypes: ['User']
});