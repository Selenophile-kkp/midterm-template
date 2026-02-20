import axios from "axios";
import useUserStore from "../stores/userStore";

const url = import.meta.env.VITE_BASE_URL;
const token = useUserStore.getState().token;

const todoApi = axios.create({
  baseURL: `${url}/todosv2`,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const hdlDelete = async ({ id }) => {
  try {
    const res = await todoApi.delete(`delete/${id}`);

    console.log(res.data);

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const hdlEdit = async ({ id, content, isdone }) => {
  try {
    const res = await todoApi.patch(`/update/${id}`, {
      ...(content !== undefined && { content }),
      ...(isdone !== undefined && { isdone }),
    });

    console.log(res.data);

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export default todoApi;
