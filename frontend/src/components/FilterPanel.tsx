import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Box,
  Button,
  OutlinedInput,
  SelectChangeEvent,
  Checkbox,
  ListItemText,
} from '@mui/material';
import { FilterOptions, Filters } from '../services/api';

interface FilterPanelProps {
  filterOptions: FilterOptions | null;
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filterOptions,
  filters,
  onFiltersChange,
}) => {
  const [localFilters, setLocalFilters] = useState<Filters>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleFilterChange = (key: keyof Filters, value: any) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleMultiSelectChange = (key: keyof Filters) => (event: SelectChangeEvent<string[] | number[]>) => {
    const value = event.target.value as string[] | number[];
    handleFilterChange(key, value);
  };

  const clearFilters = () => {
    const clearedFilters: Filters = {};
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(localFilters).some(value => 
    Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null
  );

  if (!filterOptions) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Filters
        </Typography>
        <Typography>Loading filter options...</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" gutterBottom>
          Filters
        </Typography>
        {hasActiveFilters && (
          <Button size="small" onClick={clearFilters} color="secondary">
            Clear All
          </Button>
        )}
      </Box>

      {/* Brand Filter */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Brand</InputLabel>
        <Select
          multiple
          value={localFilters.brands || []}
          onChange={handleMultiSelectChange('brands')}
          input={<OutlinedInput label="Brand" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip key={value} label={value} size="small" />
              ))}
            </Box>
          )}
        >
          {filterOptions.brands.map((brand) => (
            <MenuItem key={brand} value={brand}>
              <Checkbox checked={(localFilters.brands || []).indexOf(brand) > -1} />
              <ListItemText primary={brand} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Pack Type Filter */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Pack Type</InputLabel>
        <Select
          multiple
          value={localFilters.pack_types || []}
          onChange={handleMultiSelectChange('pack_types')}
          input={<OutlinedInput label="Pack Type" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip key={value} label={value} size="small" />
              ))}
            </Box>
          )}
        >
          {filterOptions.pack_types.map((packType) => (
            <MenuItem key={packType} value={packType}>
              <Checkbox checked={(localFilters.pack_types || []).indexOf(packType) > -1} />
              <ListItemText primary={packType} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* PPG Filter */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>PPG</InputLabel>
        <Select
          multiple
          value={localFilters.ppgs || []}
          onChange={handleMultiSelectChange('ppgs')}
          input={<OutlinedInput label="PPG" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip key={value} label={value} size="small" />
              ))}
            </Box>
          )}
        >
          {filterOptions.ppgs.map((ppg) => (
            <MenuItem key={ppg} value={ppg}>
              <Checkbox checked={(localFilters.ppgs || []).indexOf(ppg) > -1} />
              <ListItemText primary={ppg} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Channel Filter */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Channel</InputLabel>
        <Select
          multiple
          value={localFilters.channels || []}
          onChange={handleMultiSelectChange('channels')}
          input={<OutlinedInput label="Channel" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip key={value} label={value} size="small" />
              ))}
            </Box>
          )}
        >
          {filterOptions.channels.map((channel) => (
            <MenuItem key={channel} value={channel}>
              <Checkbox checked={(localFilters.channels || []).indexOf(channel) > -1} />
              <ListItemText primary={channel} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Year Filter */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Year</InputLabel>
        <Select
          multiple
          value={localFilters.years || []}
          onChange={(event) => {
            const value = event.target.value as number[];
            handleFilterChange('years', value);
          }}
          input={<OutlinedInput label="Year" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as number[]).map((value) => (
                <Chip key={value} label={value.toString()} size="small" />
              ))}
            </Box>
          )}
        >
          {filterOptions.years.map((year) => (
            <MenuItem key={year} value={year}>
              <Checkbox checked={(localFilters.years || []).indexOf(year) > -1} />
              <ListItemText primary={year.toString()} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <Box mt={2}>
          <Typography variant="subtitle2" gutterBottom>
            Active Filters:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {localFilters.brands?.map((brand) => (
              <Chip key={`brand-${brand}`} label={`Brand: ${brand}`} size="small" color="primary" />
            ))}
            {localFilters.pack_types?.map((packType) => (
              <Chip key={`pack-${packType}`} label={`Pack: ${packType}`} size="small" color="primary" />
            ))}
            {localFilters.ppgs?.map((ppg) => (
              <Chip key={`ppg-${ppg}`} label={`PPG: ${ppg}`} size="small" color="primary" />
            ))}
            {localFilters.channels?.map((channel) => (
              <Chip key={`channel-${channel}`} label={`Channel: ${channel}`} size="small" color="primary" />
            ))}
            {localFilters.years?.map((year) => (
              <Chip key={`year-${year}`} label={`Year: ${year}`} size="small" color="primary" />
            ))}
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default FilterPanel;
