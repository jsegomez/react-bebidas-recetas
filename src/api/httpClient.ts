import axios from "axios";
import { VITE_API_BASE_URL, VITE_API_KEY } from "../config/env";

export const httpClient = axios.create({
  baseURL: `${VITE_API_BASE_URL}/api/json/v1/${VITE_API_KEY}`,
  timeout: 10000
})