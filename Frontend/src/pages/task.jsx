import React from "react";
import { useAuth } from "../context/AuthContext";
import Admintask from "./Admintask";
import Employeestask from "./Employeestasks";
import HRtask from "./HRtask";

const Task = () => {
  const { user } = useAuth();

  if (!user) return null;

  return user.role === "admin" ? <Admintask /> : user.role === "HR" ? <HRtask/> : <Employeestask />;
};

export default Task;