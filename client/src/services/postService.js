import api from './api.js'

export const getAllPosts = async (page = 1, limit = 10, search = '', tag = '') => {
  const params = new URLSearchParams({ page, limit })
  if (search) params.append('search', search)
  if (tag) params.append('tag', tag)
  const { data } = await api.get(`/posts?${params}`)
  return data
}

export const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`)
  return data
}

export const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData)
  return data
}

export const updatePost = async (id, postData) => {
  const { data } = await api.put(`/posts/${id}`, postData)
  return data
}

export const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`)
  return data
}