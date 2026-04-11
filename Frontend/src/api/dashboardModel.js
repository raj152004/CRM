import axios from "../api/axios";

export const fetchEmployeePerformance = async () => {
  const token = localStorage.getItem("token");

  const res = await axios.get("/employees/performance", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.performance;
};

export const getTaskCount = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get("/tasks/count", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
