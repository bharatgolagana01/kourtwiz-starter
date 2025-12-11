import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface ClubPlan {
  id: string;
  name: string;
  // extend with backend fields if needed
}

export interface CreateClubPayload {
  name: string; // club name
  clubOwnerName: string;
  clubPhoneNumber: string;
  clubEmailId: string;
  password: string;
  clubAddress: string;
  clubCity: string;
  clubState: string;
  clubZipcode: string;
  hoursOfOperation?: string;
  planId: string;
}

export interface CreateClubResponse {
  id: string;
  name: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
}

const api = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL ?? "/",
    baseURL: "https://devapi.kourtwiz.com"
});

// ✅ call this *initially* during signup to get plan list
export const useClubPlans = () =>
  useQuery<ClubPlan[], Error>({
    queryKey: ["clubPlans"],
    queryFn: async () => {
      const res = await api.get("/club/plans", {
        headers: {
          "Accepted-Version": "v1.0",
        },
      });
      return res.data;
    },
  });

export const useCreateClub = () =>
  useMutation<CreateClubResponse, Error, CreateClubPayload>({
    mutationFn: async (payload) => {
      const { planId, ...body } = payload;

      const res = await api.post(
        `/clubs?planId=${encodeURIComponent(planId)}`,
        body,
        {
          headers: {
            "Accepted-Version": "v1.0",
          },
        }
      );

      return res.data;
    },
  });

export const useLogin = () =>
  useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: async (payload) => {
      const res = await api.post("/auth/login", payload, {
        headers: {
          "Accepted-Version": "v1.0",
        },
      });
      return res.data;
    },
  });
