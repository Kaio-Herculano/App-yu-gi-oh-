import React from 'react';
import { Box, IconButton, } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { SearchBar } from './SearchBar.tsx';

export const Banner: React.FC = () => {
    return (
        <Box
            sx={{
                backgroundColor: '#131A0A',
                width: '100%',
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: "0 10px",
                boxSizing: 'border-box',


            }}
        >

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <img src="/images/LogoBanner.png" alt="Logo" style={{ height: '50px' }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                    <Box
                        sx={{
                            fontSize: '1.8rem',
                            fontWeight: 'bold',
                            color: '#FF7F27',
                            fontFamily: 'Arial, sans-serif',
                        }}
                    >
                        FPR
                    </Box>
                    <Box
                        sx={{
                            fontSize: '1rem',
                            color: '#8BC34A',
                            fontFamily: 'Arial, sans-serif',
                        }}
                    >
                        Yu-Gi-Oh!
                    </Box>
                </Box>
            </Box>

            <SearchBar />

            <IconButton>
                <Box color="warning">
                    <ShoppingCartIcon sx={{ color: 'white' }} />

                </Box>
            </IconButton>
        </Box>
    );
};
