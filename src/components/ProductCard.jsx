import {
  Box, Button, Card, CardContent, Chip, IconButton, Tooltip, Typography,
} from "@mui/material";
import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Link as RouterLink } from "react-router-dom";
import ProductImage from "./ProductImage";
import { formatPrice } from "../utils/helpers";

// Round glass button used for the edit and delete tools on the photo
const toolSx = {
  bgcolor: "rgba(255,253,248,0.94)",
  backdropFilter: "blur(6px)",
  boxShadow: "0 4px 14px -4px rgba(43,27,12,0.3)",
  "&:hover": { bgcolor: "#fff" },
};

export default function ProductCard({ product, onEdit, onDelete }) {
  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 5;
  const leatherAndColor = [product.leather_type, product.color].filter(Boolean).join(" \u00B7 ");

  let stockLabel = "Out of stock";
  if (lowStock) stockLabel = `Only ${product.stock} left`;
  else if (inStock) stockLabel = `${product.stock} in stock`;

  let stockColor = "error.main";
  if (lowStock) stockColor = "#8A5200";
  else if (inStock) stockColor = "secondary.main";

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 28px 50px -20px rgba(43,27,12,0.3), 0 8px 16px -8px rgba(43,27,12,0.1)",
        },
        "&:hover .card-photo": { transform: "scale(1.05)" },
        // Tools stay visible on touch screens, and appear on hover or keyboard focus on desktop
        "& .card-tools": { opacity: 1, "@media (hover: hover)": { opacity: 0, transform: "translateY(-4px)" } },
        "&:hover .card-tools, &:focus-within .card-tools": { opacity: 1, transform: "none" },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
          "&:hover .card-photo": { transform: "none" },
        },
      }}
    >
      <Box sx={{ position: "relative", overflow: "hidden", bgcolor: "#F6EAD0" }}>
        <Box component={RouterLink} to={`/products/${product.id}`} aria-label={`View ${product.name}`} sx={{ display: "block" }}>
          <ProductImage
            src={product.image_url}
            alt={product.name}
            className="card-photo"
            sx={{ aspectRatio: "4 / 3", transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)" }}
          />
        </Box>

        <Chip
          label={product.category || "Uncategorized"}
          size="small"
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            bgcolor: "rgba(255,253,248,0.94)",
            backdropFilter: "blur(6px)",
            color: "secondary.main",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        />

        <Box
          className="card-tools"
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            display: "flex",
            gap: 0.75,
            transition: "opacity 0.3s, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <Tooltip title="Edit strap">
            <IconButton size="small" aria-label={`Edit ${product.name}`} onClick={() => onEdit(product)} sx={toolSx}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete strap">
            <IconButton size="small" color="error" aria-label={`Delete ${product.name}`} onClick={() => onDelete(product)} sx={toolSx}>
              <DeleteOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2.5, display: "flex", flexDirection: "column", gap: 1, "&:last-child": { pb: 2.5 } }}>
        <Typography variant="h6" component="h2" sx={{ fontSize: 19, lineHeight: 1.3 }}>
          {product.name}
        </Typography>

        {(product.lug_width || leatherAndColor) && (
          <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
            {product.lug_width ? (
              <Chip
                label={`${product.lug_width} mm`}
                size="small"
                sx={{
                  height: 24,
                  borderRadius: "6px",
                  bgcolor: "primary.main",
                  color: "text.primary",
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              />
            ) : null}
            {leatherAndColor && (
              <Typography variant="body2" color="text.secondary">{leatherAndColor}</Typography>
            )}
          </Box>
        )}

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            flexGrow: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: 1.6,
          }}
        >
          {product.description}
        </Typography>
        <Typography variant="caption" sx={{ color: stockColor, fontWeight: 600 }}>
          {stockLabel}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 1, pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
          <Typography variant="h6" component="p" sx={{ fontSize: 20, fontWeight: 700, fontFamily: '"IBM Plex Mono", monospace' }}>
            {formatPrice(product.price)}
          </Typography>
          <Button
            component={RouterLink}
            to={`/products/${product.id}`}
            color="inherit"
            size="small"
            endIcon={<ArrowForwardRounded fontSize="small" />}
            sx={{ fontWeight: 600, "&:hover": { bgcolor: "rgba(255,195,77,0.24)" } }}
          >
            Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
