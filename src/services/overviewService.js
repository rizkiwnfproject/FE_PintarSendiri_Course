import { apiAuthInstance } from "../utils/axios";

export const getOverviews = async () =>
  apiAuthInstance.get("/overviews").then((res) => res.data);
