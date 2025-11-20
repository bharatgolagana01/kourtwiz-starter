import { Box, Container, Typography } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalDocument({ title, text }) {
  return (
    <Box>
      <Navbar />

      <Container
        maxWidth="md"
        sx={{
          py: { xs: 6, md: 10 },
          minHeight: "60vh",
        }}
      >
        <Typography variant="h4" fontWeight={800} gutterBottom>
          {title}
        </Typography>
        <Typography
          variant="body2"
          component="div"
          sx={{ whiteSpace: "pre-line", lineHeight: 1.6, mt: 4 }}
        >
          {text}
        </Typography>
      </Container>

      <Footer />
    </Box>
  );
}
