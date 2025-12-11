import React from "react";
import { Box, Container } from "@mui/material";
import Navbar from "../../components/Navbar";
import ClubSignupForm from "../../features/signup/components/Signupform/SignupForm";

import playerImg from "../../assets/signup/signup_right_player.svg";
import ballImg from "../../assets/signup/signup_left_ball.svg";

import "./SignupPage.css";

function SignupPage() {
  return (
    <Box className="signup-page--container">
      <Navbar />
      <img src={playerImg} alt="Player" className="signup-player" />
      <img src={ballImg} alt="Ball" className="signup-ball" />

      <Box style={{background:'transparent', height:'calc(100vh - 65px)'}}>
        <Container maxWidth="md" className="signup-page--content">
          <ClubSignupForm />
        </Container>
      </Box>
    </Box>
  );
}

export default SignupPage;
