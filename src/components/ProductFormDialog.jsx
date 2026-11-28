import { useEffect, useState } from "react";
import {
  Alert, Autocomplete, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel,
  FormHelperText, Stack, Switch, TextField, Typography,
} from "@mui/material";
import AddPhotoAlternateOutlined from "@mui/icons-material/AddPhotoAlternateOutlined";
import ProductImage from "./ProductImage";
import { COLOR_PRESETS, LENGTH_PRESETS, LEATHER_PRESETS, LUG_PRESETS } from "../utils/helpers";

const emptyForm = {
  name: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  lug_width: "",
  leather_type: "",
  color: "",
  buckle: "",
  length: "",
  quick_release: false,
};

const MAX_IMAGE_MB = 2;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ProductFormDialog({
  open, product, categoryOptions = [], saving = false, serverError = "", serverErrors = {}, onClose, onSave,
}) {
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});

  // Fill the form when editing, or reset it when adding
  useEffect(() => {
    if (open) {
      setForm(
        product
          ? {
              name: product.name ?? "",
              price: String(product.price ?? ""),
              stock: String(product.stock ?? ""),
              category: product.category ?? "",
              description: product.description ?? "",
              lug_width: product.lug_width ? String(product.lug_width) : "",
              leather_type: product.leather_type ?? "",
              color: product.color ?? "",
              buckle: product.buckle ?? "",
              length: product.length ?? "",
              quick_release: Boolean(product.quick_release),
            }
          : emptyForm
      );
      setImageFile(null);
      setPreview(product?.image_url ?? "");
      setErrors({});
    }
  }, [open, product]);

  // Local error first, then any error the API sent back for that field
  const fieldError = (name) => errors[name] || serverErrors[name] || "";

  const setField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleChange = (event) => setField(event.target.name, event.target.value);

  // A text box that also offers suggestions. The shopper-facing filters use whatever is typed here.
  const suggestField = (name, label, options, helperText, extra = {}) => (
    <Autocomplete
      freeSolo
      options={options}
      inputValue={form[name]}
      onInputChange={(_, value) => setField(name, value)}
      renderInput={(params) => (
        <TextField
          {...params}
          margin="normal"
          label={label}
          error={Boolean(fieldError(name))}
          helperText={fieldError(name) || helperText}
          {...extra}
        />
      )}
      sx={{ flex: 1 }}
    />
  );

  // Keeps the chosen picture as a File, which is uploaded to the API when saving
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((current) => ({ ...current, image: "Choose a JPG, PNG or WEBP image." }));
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setErrors((current) => ({ ...current, image: `Image is too large. Choose one under ${MAX_IMAGE_MB} MB.` }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageFile(file);
      setPreview(String(reader.result));
      setErrors((current) => ({ ...current, image: "" }));
    };
    reader.readAsDataURL(file);
  };

  const removeNewImage = () => {
    setImageFile(null);
    setPreview(product?.image_url ?? "");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const price = Number(form.price);
    const stock = Number(form.stock);
    const lugText = String(form.lug_width).trim();
    const lug = Number(lugText);

    if (!form.name.trim()) nextErrors.name = "Strap name is required.";
    if (form.price === "" || !Number.isFinite(price) || price < 0) {
      nextErrors.price = "Enter a valid price of zero or more.";
    }
    if (form.stock === "" || !Number.isInteger(stock) || stock < 0) {
      nextErrors.stock = "Enter a whole number of zero or more.";
    }
    if (lugText !== "" && (!Number.isInteger(lug) || lug < 6 || lug > 40)) {
      nextErrors.lug_width = "Enter a whole number from 6 to 40.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      name: form.name.trim(),
      price,
      stock,
      category: form.category.trim() || "Uncategorized",
      description: form.description.trim(),
      lug_width: lugText === "" ? "" : lug,
      leather_type: form.leather_type.trim(),
      color: form.color.trim(),
      buckle: form.buckle.trim(),
      length: form.length.trim(),
      quick_release: form.quick_release,
      image: imageFile,
    });
  };

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {product ? "Edit strap" : "Add strap"}
        </DialogTitle>
        <DialogContent>
          {serverError && <Alert severity="error" sx={{ mt: 1 }}>{serverError}</Alert>}

          <TextField
            autoFocus margin="normal" fullWidth label="Strap name"
            name="name" value={form.name} onChange={handleChange}
            error={Boolean(fieldError("name"))} helperText={fieldError("name")}
            required
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0, sm: 2 }}>
            <TextField
              margin="normal" fullWidth label="Price (USD)" name="price"
              type="number" slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
              value={form.price} onChange={handleChange}
              error={Boolean(fieldError("price"))} helperText={fieldError("price")}
              required
            />
            <TextField
              margin="normal" fullWidth label="Stock" name="stock"
              type="number" slotProps={{ htmlInput: { min: 0, step: "1" } }}
              value={form.stock} onChange={handleChange}
              error={Boolean(fieldError("stock"))} helperText={fieldError("stock")}
              required
            />
          </Stack>

          {suggestField("category", "Category", categoryOptions, "Pick an existing category or type a new one")}

          <Typography variant="overline" sx={{ display: "block", mt: 2, letterSpacing: "0.12em", color: "text.secondary" }}>
            Strap details
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0, sm: 2 }}>
            {suggestField("lug_width", "Lug width (mm)", LUG_PRESETS, "Whole number, 6 to 40")}
            {suggestField("length", "Length", LENGTH_PRESETS, "For example: Standard")}
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0, sm: 2 }}>
            {suggestField("leather_type", "Leather type", LEATHER_PRESETS, "Pick one or type your own")}
            {suggestField("color", "Colour", COLOR_PRESETS, "For example: Cognac brown")}
          </Stack>

          <TextField
            margin="normal" fullWidth label="Buckle" name="buckle"
            value={form.buckle} onChange={handleChange}
            error={Boolean(fieldError("buckle"))}
            helperText={fieldError("buckle") || "For example: Brushed steel pin buckle"}
          />
          <FormControlLabel
            control={
              <Switch
                color="secondary"
                checked={form.quick_release}
                onChange={(event) => setField("quick_release", event.target.checked)}
              />
            }
            label="Quick-release spring bars"
          />

          {/* Image: uploaded with the form */}
          <Box sx={{ mt: 2 }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Box sx={{ width: 96, height: 72, borderRadius: 2, overflow: "hidden", border: "1px solid", borderColor: "divider", flexShrink: 0 }}>
                <ProductImage key={preview} src={preview} alt="Strap preview" sx={{ height: "100%" }} />
              </Box>
              <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
                <Button component="label" variant="outlined" startIcon={<AddPhotoAlternateOutlined />}>
                  {product ? "Change image" : "Upload image"}
                  <input hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} />
                </Button>
                {imageFile && (
                  <Button size="small" color="inherit" onClick={removeNewImage}>
                    Remove new image
                  </Button>
                )}
              </Stack>
            </Stack>
            {fieldError("image") && <FormHelperText error sx={{ mt: 1 }}>{fieldError("image")}</FormHelperText>}
            {!fieldError("image") && (
              <FormHelperText sx={{ mt: 1 }}>JPG, PNG or WEBP, up to {MAX_IMAGE_MB} MB. Optional.</FormHelperText>
            )}
          </Box>

          <TextField
            margin="normal" fullWidth label="Description" name="description"
            value={form.description} onChange={handleChange}
            error={Boolean(fieldError("description"))} helperText={fieldError("description")}
            multiline minRows={3}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Saving..." : product ? "Save changes" : "Add strap"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
