import { baseApi } from '../api/baseApi'

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ({ page = 1, limit = 10, search = '' }) => `/users?_page=${page}&_limit=${limit}&q=${search}`,
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: 'Users', id })), { type: 'Users', id: 'LIST' }] : [{ type: 'Users', id: 'LIST' }],
    }),
    getUser: builder.query({ query: (id) => `/users/${id}`, providesTags: (result, error, id) => [{ type: 'Users', id }] }),
    createUser: builder.mutation({
      query: (data) => ({ url: '/users', method: 'POST', body: data }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...rest }) => ({ url: `/users/${id}`, method: 'PUT', body: rest }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
  }),
})

export const { useGetUsersQuery, useGetUserQuery, useCreateUserMutation, useUpdateUserMutation, useDeleteUserMutation } = usersApi
