import { useEffect } from "react";
import axios from "service/axios.admin.customize";

const usePingUserActivity = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      axios.post("/users/ping").catch(() => {});
    }, 60000);

    return () => clearInterval(interval);
  }, []);
};

export default usePingUserActivity;
