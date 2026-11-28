import { Box, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const linkSx = { color: "inherit", "&:hover": { color: "primary.main" }, transition: "color 0.2s" };

export default function Footer({ categories = [] }) {
  return (
    <Box component="footer" sx={{ bgcolor: "#2A1A0B", color: "#E5D2A8", mt: 8 }}>
      <Box
        sx={{
          width: "var(--page-width)",
          mx: "auto",
          py: { xs: 5, md: 7 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
          gap: 4,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ color: "#F1D9A8" }}>
            S<Box component="span" sx={{ color: "primary.main" }}>TEFA</Box>
          </Typography>
          <Typography sx={{ mt: 1.5, maxWidth: 380, color: "#B39C76", lineHeight: 1.7 }}>
            Leather watch straps in every lug width. Pick your width first, then your leather.
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" sx={{ letterSpacing: "0.08em", color: "#B39C76" }}>
            BROWSE
          </Typography>
          <Stack spacing={1} sx={{ mt: 1.5 }}>
            <Box component={RouterLink} to="/" sx={linkSx}>
              All straps
            </Box>
            {categories.map((name) => (
              <Box key={name} component={RouterLink} to={`/?category=${encodeURIComponent(name)}`} sx={linkSx}>
                {name}
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>

      <Box sx={{ borderTop: "1px solid rgba(241,217,168,0.14)" }}>
        <Typography variant="body2" sx={{ width: "var(--page-width)", mx: "auto", py: 2.5, color: "#B39C76" }}>
          {"\u00A9"} {new Date().getFullYear()} STEFA. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
