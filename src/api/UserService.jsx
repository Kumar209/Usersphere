import axios from 'axios';

// const API_URL = 'https://jsonplaceholder.typicode.com/users';  --Given api
const API_URL = 'https://68a0a8c36e38a02c58195830.mockapi.io/Users';  //Self fake api created



export const getUsers = () => {
  return axios.get(API_URL);
};

export const getUser = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const addUser = (user) => {
  return axios.post(API_URL, user);
};

export const updateUser = (id, user) => {
  return axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
