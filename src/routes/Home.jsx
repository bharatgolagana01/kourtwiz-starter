import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link as RouterLink } from 'react-router-dom'

export default function Home() {
  return (
    <Box>
      <Navbar />

      {/* Hero */}
      <Container maxWidth="lg">
        <Box
          className="hero"
          sx={{
            my: 4,
            background:
              "linear-gradient(270deg, rgba(153, 153, 153, 0) 0%, rgba(0, 0, 0, 0.7) 100%)",
            maxHeight: 708,
          }}
        >
          <img
            className="hero-bg"
            src="/images/1_new.svg"
            alt="Kourtwiz court"
          />
          <Box className="hero-content">
            <Typography variant="h3" fontWeight={800} gutterBottom>
              Optimizing Club And
              <br />
              Player Satisfaction
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button variant="contained" component={RouterLink} to="/signup">
                Signup for clubs <img src="/images/left-arrow.svg" />
              </Button>
              <Button variant="outlined" component={RouterLink} to="/signup">
                Sign up for players <img src="/images/left-arrow.svg" />
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* Newsletter + Image split */}
      <Container
        maxWidth="lg"
        sx={{
          my: 6,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Grid
          container
          className="card"
          sx={{
            width: "100%",
            color: "#2C7E88",
            backgroundColor: "#F2F2F2",
            fontFamily: "onest",
            justifyContent: "center",
          }}
        >
          <Grid item xs={12} md={6}>
            <Stack spacing={2} sx={{ p: 3 }}>
              <Typography variant="h5" fontWeight={700} fontSize="42px">
                Join Our Newsletter Community ▸
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We specialize in creating visual identities for products and
                brands in your company.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ mt: 1 }}
              >
                <TextField fullWidth placeholder="Your Email" size="small" />
                <Button variant="contained" sx={{ px: 4 }}>
                  Start
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 1 }}>
              <img
                src="/images/newsletter_image.svg"
                alt="Newsletter court"
                className="rounded newsletter-img"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* App Section */}
      <Box
        sx={{
          mt: { xs: 8, md: 12 },
          px: { xs: 0, md: 2 },
          mb: { xs: 10, md: 12 }, // space for the overflowed phones
        }}
      >
        <Container maxWidth="lg" sx={{ overflow: "visible" }}>
          <Box
            sx={{
              position: "relative",
              bgcolor: "#2C7E88",
              borderRadius: 2,
              color: "white",
              px: { xs: 3, md: 6 },
              pt: { xs: 6, md: 8 },
              pb: { xs: 8, md: 8 },
              overflow: "visible", // important so phones can go out of teal
            }}
          >
            <Grid container spacing={4} alignItems="center">
              {/* Phones */}
              <Grid
                item
                xs={12}
                md={6}
                sx={{
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                <Box
                  component="img"
                  src="/images/home_page_phone.svg"
                  alt="App phones"
                  sx={{
                    width: { xs: "80%", sm: "65%", md: "100%" },
                    maxWidth: 420,
                    height: "auto",
                    display: "block",
                    mx: { xs: "auto", md: 0 },
                    // make phones stick out of the teal box on mobile
                    transform: {
                      xs: "translateY(48px)", // out of teal onto gray/white area
                      md: "none", // normal on desktop
                    },
                  }}
                />
              </Grid>

              {/* Text + badges */}
              <Grid item xs={12} md={6}>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  gutterBottom
                  sx={{ textAlign: { xs: "center", md: "left" } }}
                >
                  Take Control with Our Mobile App
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    opacity: 0.9,
                    mb: 3,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  Get a KourtWiz mobile app for Android &amp; iOS. Your members
                  and guests will love it.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    justifyContent: { xs: "center", md: "flex-start" },
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src="/images/google-play-badge.svg"
                    alt="Google Play"
                    sx={{ height: 40, width: "auto" }}
                  />
                  <Box
                    component="img"
                    src="/images/app-store-badge.svg"
                    alt="App Store"
                    sx={{ height: 40, width: "auto" }}
                  />
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
