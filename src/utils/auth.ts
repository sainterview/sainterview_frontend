import axios from "axios";

const fetcher = async (url: string) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  axios
    .get(url, {
      headers,
    })
    .then((res) => res.data);
};

export default { fetcher };
