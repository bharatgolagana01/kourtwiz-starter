// src/router.tsx
import React from "react";
import { createBrowserRouter, RouteObject } from "react-router-dom";

import Home from "../routes/Home";
import Login from "../routes/Login";
import Signup from "../routes/Signup";
import NotFound from "../routes/NotFound";
import PrivateRoute from "../components/PrivateRoute";

import Members from "../routes/Members";
import Bookings from "../routes/Bookings";
import MembershipPlans from "../routes/MembershipPlans";
import Devices from "../routes/Devices";
import Courts from "../routes/Courts";
import Profile from "../routes/Profile";
import CreatePlay from "../routes/CreatePlay";
import Coach from "../routes/Coach";

import TermsOfUse from "../routes/TermsOfUse";
import PrivacyPolicy from "../routes/PrivacyPolicy";
import SignupPage from "../pages/signup-page/SignupPage";
import SupportPage from "../pages/SupportPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/termsofuse",
    element: <TermsOfUse />,
  },
  {
    path: "/privacy-policy",
    element: <PrivacyPolicy />,
  },
  {
    path: "/support",
    element: <SupportPage />,
  },

  {
    path: "/app",
    element: <PrivateRoute />,
    children: [
      { index: true, element: <Members /> },
      { path: "members", element: <Members /> },
      { path: "bookings", element: <Bookings /> },
      { path: "membership-plans", element: <MembershipPlans /> },
      { path: "devices", element: <Devices /> },
      { path: "courts", element: <Courts /> },
      { path: "profile", element: <Profile /> },
      { path: "create-play", element: <CreatePlay /> },
      { path: "coach", element: <Coach /> },
    ],
  },

  // ---------- 404 -------------
  {
    path: "*",
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes);
