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

export default function Home() {
  return (
    <Box>
      <Navbar />

      {/* Hero */}
      <Container maxWidth="lg">
        <Box
          className="hero"
          sx={{ my: 4 }}
          style={{
            background:
              "linear-gradient(270deg, rgba(153, 153, 153, 0) 0%, rgba(0, 0, 0, 0.7) 100%)",
            "max-height": "708px",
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
              <Button variant="contained">
                Signup for clubs <img src="../images/left-arrow.svg" />
              </Button>
              <Button variant="outlined">
                Sign up for players <img src="../images/left-arrow.svg" />
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* Newsletter + Image split */}
      <Container
        maxWidth="lg"
        sx={{ my: 6 }}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          marginLeft: "auto",
        }}
      >
        <Grid
          container
          className="card"
          style={{
            width: "100%",
            color: "#2C7E88",
            backgroundColor: "#F2F2F2",
            fontFamily: "onest",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Grid item xs={12} md={6}>
            <Stack spacing={2} sx={{ p: 3 }}>
              <Typography variant="h5" fontWeight={700} fontSize={"42px"}>
                Join Our Newsletter Community ▸
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We specialize in creating visual identities for products and
                brands in your company.
              </Typography>
              <Stack direction="row" spacing={2}>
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
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* App Section */}
      <Container
        maxWidth="lg"
        sx={{ my: 6 }}
        style={{
          maxWidth: "98.5%",
          display: "flex",
          justifyContent: "center",
          marginTop: "12rem",
        }}
      >
        <Grid
          container
          spacing={3}
          sx={{
            background: "#2C7E88",
            borderRadius: 2,
            color: "white",
            alignItems: "center",
            height: "432px",
          }}
        >
          <Grid item xs={12} md={6}>
            <img
              src="/images/home_page_phone.svg"
              alt="App phones"
              className="phones"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" fontWeight={800} gutterBottom>
              Take Control with Our Mobile App
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>
              Get a KourtWiz mobile app for Android & iOS. Your members and
              guests will love it.
            </Typography>
            <Stack direction="row" spacing={2}>
              <img
                src="/images/google-play-badge.svg"
                alt="Google Play"
                height="40"
              />
              <img
                src="/images/app-store-badge.svg"
                alt="App Store"
                height="40"
              />
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </Box>
  );
}
