import API from "../axios/axios.instance";


export const getUserProfile = async () => {
    const { data } = await API.get("https://api.github.com/repos/TanStack/query");
    return data;
  };