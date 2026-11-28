import {
  Autocomplete, Box, Button, Chip, FormControlLabel, InputAdornment, MenuItem, Stack, Switch, TextField, Typography,
} from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import FilterAltOffOutlined from "@mui/icons-material/FilterAltOffOutlined";

// A multi-select box where the shopper can pick a suggestion or type their own word.
function SuggestField({ label, placeholder, options, value, onChange }) {
  return (
    <Autocomplete
      multiple
      freeSolo
      size="small"
      options={options}
      value={value}
      onChange={(_, next) => onChange(next.map((item) => String(item).trim()).filter(Boolean))}
      filterSelectedOptions
      renderValue={(selected, getItemProps) =>
        selected.map((option, index) => {
          const { key, ...itemProps } = getItemProps({ index });
          return <Chip key={key} label={option} size="small" color="secondary" {...itemProps} />;
        })
      }
      renderInput={(params) => <TextField {...params} label={label} placeholder={value.length ? "" : placeholder} />}
      sx={{ flex: 1, minWidth: { sm: 220 } }}
    />
  );
}

// Search box, sort, category chips and strap filters. State lives in the parent page.
export default function ProductFilters({
  query, onQueryChange, categories, counts, category, onCategoryChange, sort, onSortChange,
  lugOptions, lug, onLugChange, leatherOptions, leather, onLeatherChange,
  colorOptions, color, onColorChange, quick, onQuickChange, activeCount, onClear,
}) {
  const toggleLug = (width) =>
    onLugChange(lug.includes(width) ? lug.filter((item) => item !== width) : [...lug, width]);

  return (
    <Stack spacing={2.5} sx={{ mb: 3 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          fullWidth
          placeholder="Search strap name..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          slotProps={{
            htmlInput: { "aria-label": "Search straps by name" },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="Sort by"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          sx={{ minWidth: { sm: 230 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <TuneRounded fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        >
          <MenuItem value="default">Newest added</MenuItem>
          <MenuItem value="price-asc">Price: low to high</MenuItem>
          <MenuItem value="price-desc">Price: high to low</MenuItem>
          <MenuItem value="name-asc">Name: A to Z</MenuItem>
        </TextField>
      </Stack>

      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
        {categories.map((name) => {
          const selected = name === category;
          return (
            <Chip
              key={name}
              clickable
              onClick={() => onCategoryChange(name)}
              color={selected ? "primary" : "default"}
              variant={selected ? "filled" : "outlined"}
              label={`${name}  ${counts[name] ?? 0}`}
              sx={{ fontWeight: 600, height: 36, px: 0.5, bgcolor: selected ? undefined : "background.paper" }}
            />
          );
        })}
      </Box>

      {/* Strap filters: lug width first, then leather and colour */}
      <Box
        sx={{
          p: 2.5,
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          display: "grid",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: "0.04em", color: "text.secondary" }}>
            LUG WIDTH
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
            {lugOptions.length === 0 && (
              <Typography variant="body2" color="text.secondary">No lug widths listed yet.</Typography>
            )}
            {lugOptions.map((width) => {
              const selected = lug.includes(width);
              return (
                <Chip
                  key={width}
                  clickable
                  onClick={() => toggleLug(width)}
                  aria-pressed={selected}
                  color={selected ? "secondary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                  label={`${width} mm`}
                  sx={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 600, borderRadius: "10px", height: 36 }}
                />
              );
            })}
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
            Not sure? Measure the gap between the two lugs, the horns where the strap attaches, in millimetres.
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: { sm: "center" } }}>
          <SuggestField
            label="Leather"
            placeholder="Type or choose leather"
            options={leatherOptions}
            value={leather}
            onChange={onLeatherChange}
          />
          <SuggestField
            label="Colour"
            placeholder="Type or choose colour"
            options={colorOptions}
            value={color}
            onChange={onColorChange}
          />
          <FormControlLabel
            control={<Switch color="secondary" checked={quick} onChange={(event) => onQuickChange(event.target.checked)} />}
            label="Quick-release only"
            sx={{ ml: { sm: 1 }, whiteSpace: "nowrap" }}
          />
        </Stack>

        {activeCount > 0 && (
          <Box>
            <Button size="small" color="inherit" startIcon={<FilterAltOffOutlined />} onClick={onClear}>
              Clear filters ({activeCount})
            </Button>
          </Box>
        )}
      </Box>
    </Stack>
  );
}
