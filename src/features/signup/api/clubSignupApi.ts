import axios from "axios";
import { ClubSignupFormValues } from "../components/ClubSignupForm";

export const createClubSignup = async (payload: ClubSignupFormValues) => {
  // tweak URL to match your backend route
  const { data } = await axios.post("/api/clubs/signup", payload);
  return data;
};
