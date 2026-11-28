import { useState } from "react";
import {
  AppBar, Box, Button, Chip, Divider, Drawer, IconButton, InputAdornment, List,
  ListItemButton, ListItemText, Menu, MenuItem, TextField, Toolbar, Tooltip, Typography,
} from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import LoginRounded from "@mui/icons-material/LoginRounded";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import AdminPanelSettingsOutlined from "@mui/icons-material/AdminPanelSettingsOutlined";
import {
  Link as RouterLink, useLocation, useNavigate, useSearchParams,
} from "react-router-dom";
import { useAdmin } from "../context/AdminContext";

const PALE = "#F1D9A8";

// Underline that grows in under the active nav item
const navButtonSx = (active) => ({
  position: "relative",
  color: active ? "primary.main" : PALE,
  fontWeight: active ? 700 : 500,
  px: 1.75,
  "&:hover": { bgcolor: "rgba(241,217,168,0.12)", color: "#fff" },
  "&::after": {
    content: '""',
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 4,
    height: 2,
    borderRadius: 2,
    bgcolor: "primary.main",
    transform: active ? "scaleX(1)" : "scaleX(0)",
    transformOrigin: "left",
    transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
  },
  "&:hover::after": { transform: "scaleX(1)" },
});

export default function Header({ categories = [] }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { admin, logout, openLogin } = useAdmin();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [term, setTerm] = useState("");

  const activeCategory = params.get("category") || "All";
  const onCatalog = location.pathname === "/" || location.pathname.startsWith("/products");
  const categoryActive = location.pathname === "/" && activeCategory !== "All";

  const goCategory = (name) => {
    navigate(name === "All" ? "/" : `/?category=${encodeURIComponent(name)}`);
    setMenuAnchor(null);
    setDrawerOpen(false);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const value = term.trim();
    navigate(value ? `/?q=${encodeURIComponent(value)}` : "/");
    setDrawerOpen(false);
  };

  const searchField = (
    <TextField
      size="small"
      placeholder="Search straps by name..."
      value={term}
      onChange={(event) => setTerm(event.target.value)}
      fullWidth
      sx={{
        "& .MuiOutlinedInput-root": {
          bgcolor: PALE,
          color: "text.primary",
          "& fieldset": { borderColor: "transparent" },
          "&:hover fieldset": { borderColor: "transparent" },
          "&.Mui-focused": { bgcolor: "#FFFDF8" },
        },
        "& input::placeholder": { color: "#7A6648", opacity: 1 },
      }}
      slotProps={{
        htmlInput: { "aria-label": "Search straps" },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded fontSize="small" sx={{ color: "#7A6648" }} />
            </InputAdornment>
          ),
        },
      }}
    />
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#603E1E",
        color: PALE,
        borderBottom: "1px solid rgba(241,217,168,0.16)",
      }}
    >
      <Toolbar sx={{ width: "var(--page-width)", mx: "auto", px: 0, minHeight: { xs: 64, md: 72 }, gap: 1 }}>
        <Typography
          component={RouterLink}
          to="/"
          variant="h5"
          sx={{ color: PALE, fontWeight: 700, letterSpacing: "0.02em", mr: { md: 4 }, flexGrow: { xs: 1, md: 0 } }}
        >
          S<Box component="span" sx={{ color: "primary.main" }}>TEFA</Box>
        </Typography>

        {/* Desktop navigation */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", flexGrow: 1 }}>
          <Button component={RouterLink} to="/" color="inherit" sx={navButtonSx(onCatalog && !categoryActive)}>
            Straps
          </Button>
          <Button
            color="inherit"
            onClick={(event) => setMenuAnchor(event.currentTarget)}
            endIcon={<KeyboardArrowDownRounded />}
            aria-haspopup="true"
            aria-expanded={Boolean(menuAnchor)}
            sx={navButtonSx(categoryActive)}
          >
            {categoryActive ? activeCategory : "Categories"}
          </Button>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
            {["All", ...categories].map((name) => (
              <MenuItem key={name} selected={name === activeCategory && location.pathname === "/"} onClick={() => goCategory(name)} sx={{ minWidth: 180, borderRadius: 2, mx: 0.5 }}>
                {name === "All" ? "All straps" : name}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Box component="form" onSubmit={submitSearch} sx={{ display: { xs: "none", md: "block" }, width: 280 }}>
          {searchField}
        </Box>

        {/* Admin session */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5, ml: 1 }}>
          {admin ? (
            <>
              <Chip
                icon={<AdminPanelSettingsOutlined />}
                label={admin.name || "Admin"}
                variant="outlined"
                sx={{ fontWeight: 600, color: PALE, borderColor: "rgba(241,217,168,0.5)", "& .MuiChip-icon": { color: PALE } }}
              />
              <Tooltip title="Log out">
                <IconButton aria-label="Log out" onClick={logout} sx={{ color: PALE }}>
                  <LogoutRounded fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <Button
              variant="outlined"
              startIcon={<LoginRounded />}
              onClick={openLogin}
              sx={{ color: PALE, borderColor: "rgba(241,217,168,0.5)", "&:hover": { borderColor: PALE, bgcolor: "rgba(241,217,168,0.1)" } }}
            >
              Admin login
            </Button>
          )}
        </Box>

        {/* Mobile menu button */}
        <IconButton
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
          sx={{ display: { md: "none" }, color: PALE }}
        >
          <MenuRounded />
        </IconButton>
      </Toolbar>

      {/* Mobile drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)} PaperProps={{ sx: { width: "min(320px, 86vw)", p: 2.5, color: "text.primary" } }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h5" sx={{ color: "secondary.main" }}>
            S<Box component="span" sx={{ color: "#C98A00" }}>TEFA</Box>
          </Typography>
          <IconButton aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <CloseRounded />
          </IconButton>
        </Box>

        <Box component="form" onSubmit={submitSearch} sx={{ mb: 2 }}>
          {searchField}
        </Box>

        <List disablePadding>
          <ListItemButton component={RouterLink} to="/" onClick={() => setDrawerOpen(false)} sx={{ borderRadius: 2 }}>
            <ListItemText primary="Straps" slotProps={{ primary: { fontWeight: 600 } }} />
          </ListItemButton>
        </List>
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="caption" color="text.secondary" sx={{ px: 2, letterSpacing: "0.06em" }}>
          CATEGORIES
        </Typography>
        <List>
          {categories.map((name) => (
            <ListItemButton key={name} selected={name === activeCategory && location.pathname === "/"} onClick={() => goCategory(name)} sx={{ borderRadius: 2 }}>
              <ListItemText primary={name} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 1.5 }} />
        <List disablePadding>
          {admin ? (
            <ListItemButton onClick={() => { logout(); setDrawerOpen(false); }} sx={{ borderRadius: 2 }}>
              <ListItemText primary={`Log out (${admin.name || "Admin"})`} />
            </ListItemButton>
          ) : (
            <ListItemButton onClick={() => { setDrawerOpen(false); openLogin(); }} sx={{ borderRadius: 2 }}>
              <ListItemText primary="Admin login" />
            </ListItemButton>
          )}
        </List>
      </Drawer>
    </AppBar>
  );
}
