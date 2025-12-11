import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  CircularProgress,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  InputAdornment,
  Link,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useCreateClub,
  useClubPlans,
  CreateClubPayload,
} from "../../api/clubSignup.mutations";
import { useNavigate } from "react-router-dom";

const US_PHONE_RE = /^\+?1?[-.\s()]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

const IN_PHONE_RE = /^(?:\+?91[-\s]?)?[6-9]\d{9}$/; // 10-digit starting 6–9, optional +91

const HOURS_OPTIONS = [
  "6 am – 10 pm",
  "7 am – 9 pm",
  "8 am – 8 pm",
  "9 am – 9 pm",
  "24/7",
];

// ---- Zod schema ----
export const clubSignupSchema = z
  .object({
    name: z.string().min(1, "Club name is required"),
    clubOwnerName: z.string().min(1, "Club owner name is required"),

    clubPhoneNumber: z
      .string()
      .trim()
      .min(1, "Club phone number is required")
      .refine(
        (val) => US_PHONE_RE.test(val) || IN_PHONE_RE.test(val),
        "Enter a valid US or Indian phone number"
      ),

    clubEmailId: z
      .string()
      .min(1, "Club email is required")
      .email("Enter a valid email address"),

    password: z.string().min(6, "Password must be at least 6 characters long"),

    confirmPassword: z.string(),

    clubZipcode: z
      .string()
      .min(1, "Zipcode is required")
      .regex(/^\d{5}(?:-\d{4})?$/, "Enter a valid US ZIP code"),

    clubCity: z.string().min(1, "City is required"),
    clubState: z.string().min(1, "State is required"),

    clubAddress: z.string().min(1, "Club address is required"),

    hoursOfOperation: z
      .string()
      .optional()
      .transform((v) => v ?? ""),

    planId: z.string().min(1, "Please select a plan"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type ClubSignupFormValues = z.infer<typeof clubSignupSchema>;

// ---- Initial values ----
const initialValues: ClubSignupFormValues = {
  name: "",
  clubOwnerName: "",
  clubPhoneNumber: "",
  clubEmailId: "",
  password: "",
  confirmPassword: "",
  clubZipcode: "",
  clubCity: "",
  clubState: "",
  clubAddress: "",
  hoursOfOperation: "",
  planId: "",
};

const ClubSignupForm: React.FC = () => {
  const navigate = useNavigate();

  const {
    data: plans,
    isLoading: isPlansLoading,
    isError: isPlansError,
  } = useClubPlans(); // GET /clubs/plans

  const createClubMutation = useCreateClub();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    setValue,
    setError,
    clearErrors,
  } = useForm<ClubSignupFormValues>({
    resolver: zodResolver(clubSignupSchema),
    defaultValues: initialValues,
    mode: "onBlur",
  });

  const zip = watch("clubZipcode");

  // password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // success + error dialogs
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [errorDialogOpen, setErrorDialogOpen] = useState(false);
  const [createdClubName, setCreatedClubName] = useState<string>("");
  const [createdPlanName, setCreatedPlanName] = useState<string | undefined>(
    undefined
  );

  // Auto-fetch city/state from US ZIP
  useEffect(() => {
    const zipTrimmed = (zip || "").trim();
    if (!zipTrimmed || zipTrimmed.length < 5) return;

    const five = zipTrimmed.slice(0, 5);
    if (!/^\d{5}$/.test(five)) return;

    let aborted = false;

    const fetchCityState = async () => {
      try {
        const res = await fetch(`https://api.zippopotam.us/us/${five}`);
        if (!res.ok) {
          if (!aborted) {
            setError("clubZipcode", {
              type: "manual",
              message: "ZIP not found",
            });
            setValue("clubCity", "");
            setValue("clubState", "");
          }
          return;
        }

        const data = await res.json();
        const place = data.places?.[0];
        if (place && !aborted) {
          setValue("clubCity", place["place name"], { shouldValidate: true });
          setValue("clubState", place["state"], { shouldValidate: true });
          clearErrors(["clubCity", "clubState", "clubZipcode"]);
        }
      } catch (e) {
        if (!aborted) {
          console.error("ZIP lookup failed", e);
        }
      }
    };

    fetchCityState();
    return () => {
      aborted = true;
    };
  }, [zip, setValue, setError, clearErrors]);

  const onSubmit = (data: ClubSignupFormValues) => {
    const { confirmPassword, ...rest } = data;
    const payload: CreateClubPayload = { ...rest };

    createClubMutation.mutate(payload, {
      onSuccess: (club: any) => {
        setCreatedClubName(club.name);
        setCreatedPlanName(club.plan?.name);
        setSuccessDialogOpen(true);
        reset(initialValues);
      },
      onError: () => {
        setErrorDialogOpen(true);
      },
    });
  };

  const isSubmitting = createClubMutation.isPending;

  const handleGoToLogin = () => {
    setSuccessDialogOpen(false);
    navigate("/login"); // adjust route if different
  };

  const handleCloseErrorDialog = () => {
    setErrorDialogOpen(false);
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 4 },
          border: "1px solid #e5e8eb",
          maxWidth: "635px",
          borderRadius: "70px",
          position: "relative",
        }}
      >
        {isSubmitting && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(255,255,255,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "70px",
              zIndex: 2,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            KourtWiz Club Signup
          </Typography>

          <Grid container spacing={1}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Club Name"
                placeholder="e.g., Rohan Testing Club"
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Club Owner Name"
                placeholder="e.g., Gudur Rohan Reddy"
                {...register("clubOwnerName")}
                error={!!errors.clubOwnerName}
                helperText={errors.clubOwnerName?.message}
              />
            </Grid>}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Club Phone Number"
                placeholder="+1 (555) 123-4567 or +91 94911 99277"
                {...register("clubPhoneNumber")}
                error={!!errors.clubPhoneNumber}
                helperText={errors.clubPhoneNumber?.message}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Club Email"
                placeholder="bharat@kourtwiz.com"
                {...register("clubEmailId")}
                error={!!errors.clubEmailId}
                helperText={errors.clubEmailId?.message}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                type={showPassword ? "text" : "password"}
                fullWidth
                label="Password"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                type={showConfirmPassword ? "text" : "password"}
                fullWidth
                label="Confirm Password"
                {...register("confirmPassword")}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle confirm password visibility"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showConfirmPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Zipcode"
                placeholder="60091"
                {...register("clubZipcode")}
                error={!!errors.clubZipcode}
                helperText={errors.clubZipcode?.message}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="City"
                placeholder="Auto-filled from ZIP"
                {...register("clubCity")}
                error={!!errors.clubCity}
                helperText={errors.clubCity?.message}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="State"
                placeholder="Auto-filled from ZIP"
                {...register("clubState")}
                error={!!errors.clubState}
                helperText={errors.clubState?.message}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Club Address"
                placeholder="Mendham"
                {...register("clubAddress")}
                error={!!errors.clubAddress}
                helperText={errors.clubAddress?.message}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Hours of Operation"
                placeholder="Select hours"
                {...register("hoursOfOperation")}
                error={!!errors.hoursOfOperation}
                helperText={errors.hoursOfOperation?.message}
              >
                <MenuItem value="">Select hours</MenuItem>
                {HOURS_OPTIONS.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Plan"
                {...register("planId")}
                error={!!errors.planId}
                helperText={
                  errors.planId?.message ||
                  (isPlansError ? "Failed to load plans" : "")
                }
                disabled={isPlansLoading || !plans}
              >
                {isPlansLoading && (
                  <MenuItem value="" disabled>
                    Loading plans...
                  </MenuItem>
                )}
                <MenuItem value="">Select plan</MenuItem>
                {plans?.map((plan) => (
                  <MenuItem key={plan.id} value={plan.id}>
                    {plan.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Creating club...
              </>
            ) : (
              "Join as Club"
            )}
          </Button>

          <Typography variant="caption" display="block" sx={{ mt: 2 }}>
            By continuing you agree to our{" "}
            <Link
              href="https://www.kourtwiz.com/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacy policy
            </Link>{" "}
            and{" "}
            <Link
              href="https://www.kourtwiz.com/termsofuse"
              target="_blank"
              rel="noopener noreferrer"
            >
              terms of use
            </Link>
            .
          </Typography>
        </Box>
      </Paper>
      <Dialog open={successDialogOpen} onClose={handleGoToLogin}>
        <DialogTitle>🎉 Club Signup Successful</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Your club <strong>{createdClubName}</strong> has been created
            successfully.
          </Typography>
          {createdPlanName && (
            <Typography variant="body2">
              Selected plan: <strong>{createdPlanName}</strong>
            </Typography>
          )}
          <Typography variant="body2" sx={{ mt: 2 }}>
            You can now log in with your club email and password.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleGoToLogin} variant="contained">
            Go to Login
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={errorDialogOpen} onClose={handleCloseErrorDialog}>
        <DialogTitle>❌ Error Creating the Club</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Error creating the club. Try again or contact{" "}
            <Link href="mailto:support@kourtwiz.com">support@kourtwiz.com</Link>{" "}
            for more help.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseErrorDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ClubSignupForm;
