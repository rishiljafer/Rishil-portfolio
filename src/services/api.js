export const apiCall = async (url, options = {}) => {
  const response = await fetch(url, options)
  return response.json()
}
