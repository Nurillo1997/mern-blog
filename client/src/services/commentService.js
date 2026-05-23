import api from './api.js'

export const getComments = async (postId) => {
  const { data } = await api.get(`/posts/${postId}/comments`)
  return data
}

export const addComment = async (postId, content) => {
  const { data } = await api.post(`/posts/${postId}/comments`, { content })
  return data
}

export const deleteComment = async (postId, commentId) => {
  const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`)
  return data
}