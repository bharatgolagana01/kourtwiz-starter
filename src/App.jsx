import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Login from "./routes/Login";
import Signup from "./routes/Signup";
import NotFound from "./routes/NotFound";
import PrivateRoute from "./components/PrivateRoute";

import Members from "./routes/Members";
import Bookings from "./routes/Bookings";
import MembershipPlans from "./routes/MembershipPlans";
import Devices from "./routes/Devices";
import Courts from "./routes/Courts";
import Profile from "./routes/Profile";
import CreatePlay from "./routes/CreatePlay";
import Coach from "./routes/Coach";
import TermsOfUse from "./routes/TermsOfUse";
import PrivacyPolicy from "./routes/PrivacyPolicy";
import SupportPage from "./pages/SupportPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/termsofuse" element={<TermsOfUse />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/app" element={<PrivateRoute />}>
        <Route index element={<Members />} />
        <Route path="members" element={<Members />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="membership-plans" element={<MembershipPlans />} />
        <Route path="devices" element={<Devices />} />
        <Route path="courts" element={<Courts />} />
        <Route path="profile" element={<Profile />} />
        <Route path="create-play" element={<CreatePlay />} />
        <Route path="coach" element={<Coach />} />
      </Route>
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
