import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export const SearchBar: React.FC = () => {
    return (
        <TextField
            placeholder="Pesquisar"
            variant="outlined"
            size="small"
            sx={{
                width: '320px',
                backgroundColor: '#fff',
                borderRadius: '4px',
                '& .MuiOutlinedInput-root': {
                    borderRadius: '4px'
                }
            }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                        <SearchIcon sx={{ color: '#4CAF50' }} />
                    </InputAdornment>
                )
            }}
        />
    );
};
