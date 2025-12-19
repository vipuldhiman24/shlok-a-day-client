import axios from "axios";

export const fetchDailyShlok = () =>
  axios.get("http://localhost:8080/api/shloks/daily");
