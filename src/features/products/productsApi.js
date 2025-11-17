import { baseApi } from '../api/baseApi'

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({ page = 1, limit = 10, search = '' }) => `/posts?_page=${page}&_limit=${limit}&q=${search}`,
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: 'Products', id })), { type: 'Products', id: 'LIST' }] : [{ type: 'Products', id: 'LIST' }],
    }),
    getProduct: builder.query({ query: (id) => `/posts/${id}`, providesTags: (result, error, id) => [{ type: 'Products', id }] }),
    createProduct: builder.mutation({
      query: (data) => ({ url: '/posts', method: 'POST', body: data }),
      invalidatesTags: [{ type: 'Products', id: 'LIST' }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...rest }) => ({ url: `/posts/${id}`, method: 'PUT', body: rest }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/posts/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Products', id: 'LIST' }],
    }),
  }),
})

export const { useGetProductsQuery, useGetProductQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productsApi
