import { createTheme } from "@mui/material/styles";

// STEFA palette: brown, pale gold and glowing gold, same as the Laravel shop pages
const ink = "#2B1B0C";
const brown = "#603E1E";
const gold = "#FFC34D";
const goldDeep = "#F0AC1F";
const line = "#E6D3AB";
const display = '"Fraunces", Georgia, serif';
const easeOut = "cubic-bezier(0.16, 1, 0.3, 1)";

const theme = createTheme({
  palette: {
    // Glowing gold is the action color; dark ink on gold keeps button text readable.
    primary: { main: gold, dark: goldDeep, contrastText: ink },
    secondary: { main: brown },
    text: { primary: ink, secondary: "#6B5238" },
    background: { default: "#FBF5E8", paper: "#FFFDF8" },
    divider: line,
    error: { main: "#B3382F" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
    h3: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.01em" },
    h4: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.01em" },
    h5: { fontFamily: display, fontWeight: 700, letterSpacing: "0.02em" },
    h6: { fontFamily: display, fontWeight: 600, letterSpacing: "0" },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "0.01em" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 12,
          minHeight: 42,
          paddingInline: 20,
          transition: `background-color 0.2s, box-shadow 0.3s ${easeOut}, transform 0.2s ${easeOut}, border-color 0.2s`,
          "&:active": { transform: "scale(0.98)" },
        },
        containedPrimary: {
          boxShadow: "0 10px 22px -12px rgba(240,172,31,0.8)",
          "&:hover": { boxShadow: "0 14px 26px -12px rgba(240,172,31,0.9)", transform: "translateY(-1px)" },
        },
        outlined: { borderColor: line },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: `background-color 0.2s, color 0.2s, transform 0.2s ${easeOut}`, "&:active": { transform: "scale(0.94)" } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${line}`,
          boxShadow: "0 1px 2px rgba(43,27,12,0.05)",
          borderRadius: 20,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 500 },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { "&.Mui-focused": { color: brown } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#FFFDF8",
          transition: "box-shadow 0.25s, border-color 0.2s",
          "&.Mui-focused": { boxShadow: "0 0 0 4px rgba(255,195,77,0.28)" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: goldDeep },
        },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 24 } },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: { tooltip: { backgroundColor: ink, fontSize: 12, borderRadius: 8 }, arrow: { color: ink } },
    },
    MuiMenu: {
      styleOverrides: { paper: { borderRadius: 16, border: `1px solid ${line}`, boxShadow: "0 22px 44px -16px rgba(43,27,12,0.24)", marginTop: 8 } },
    },
  },
});

export default theme;
