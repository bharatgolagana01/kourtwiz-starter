import React from "react";
import {
  Container,
  Grid,
  Link,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import {
  PRIVACY_POLICY_TEXT,
  TERMS_OF_USE_TEXT,
} from "../content/legal";

export default function Footer() {
  // ✅ Correct useState – no TS generics in .jsx
  const [openDialog, setOpenDialog] = React.useState(null); // null | 'privacy' | 'terms'

  // ✅ Factory function that remembers which dialog to open
  const handleOpen = (type) => (event) => {
    event.preventDefault();
    setOpenDialog(type);
  };

  const handleClose = () => setOpenDialog(null);

  const dialogTitle =
    openDialog === "privacy"
      ? "Privacy Policy"
      : openDialog === "terms"
      ? "Terms of Use"
      : "";

  const dialogText =
    openDialog === "privacy" ? PRIVACY_POLICY_TEXT : TERMS_OF_USE_TEXT;

  return (
    <>
      <footer className="footer">
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Stack spacing={1}>
                <img
                  src="/images/logo.svg"
                  height="28"
                  alt="logo"
                  style={{ opacity: 0.9 }}
                />
                <Typography variant="body2" color="text.secondary">
                  KourtWiz makes court & club booking seamless and smart.
                  Schedule and play—anytime, anywhere.
                </Typography>
              </Stack>
            </Grid>

            <Grid item xs={6} md={2}>
              <Typography fontWeight={700} gutterBottom>
                Navigation
              </Typography>
              <Stack>
                <Link href="/">Home</Link>
                <Link href="/" underline="none">
                  About Us
                </Link>
                <Link href="/" underline="none">
                  Clubs
                </Link>
                <Link href="/" underline="none">
                  Pricing
                </Link>
              </Stack>
            </Grid>

            <Grid item xs={6} md={2}>
              <Typography fontWeight={700} gutterBottom>
                Licence
              </Typography>
              <Stack spacing={0.5}>
                <Link href="#" underline="none" onClick={handleOpen("privacy")}>
                  Privacy Policy
                </Link>
                <Link href="#" underline="none" onClick={handleOpen("terms")}>
                  Terms of Use
                </Link>
              </Stack>
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography fontWeight={700} gutterBottom>
                Contact
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">+1 973-699-4697</Typography>
                <Typography variant="body2">support@kourtwiz.com</Typography>
              </Stack>
            </Grid>
          </Grid>

          <Typography
            variant="caption"
            display="block"
            sx={{ mt: 4, opacity: 0.7, textAlign: "center" }}
          >
            Copyright © 2025 KourtWiz. All Rights Reserved.
          </Typography>
        </Container>
      </footer>

      {/* Dialog */}
      <Dialog
        open={Boolean(openDialog)}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        scroll="paper"
      >
        <DialogTitle>{dialogTitle}</DialogTitle>
        <DialogContent dividers>
          <Typography
            variant="body2"
            component="div"
            sx={{ whiteSpace: "pre-line" }}
          >
            {dialogText}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
