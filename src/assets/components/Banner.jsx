// src/components/Banner.jsx
import React from 'react';
import { Box, Typography, Button, Container, Grid } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { motion } from 'framer-motion';

const Banner = () => {
  return (
    <Box sx={{ bgcolor: 'background.paper', py: 10 }}>
      <Container maxWidth={false}>
        <Grid container spacing={4} alignItems="center">
          {/* Text */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography variant="h3" component="h1" gutterBottom>
                Step Into Comfort
              </Typography>
              <Typography variant="h6" color="text.secondary" paragraph>
                Premium sneakers crafted for your lifestyle. Style, comfort, and durability in every step.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                startIcon={<ShoppingCartIcon />}
              >
                Shop Now
              </Button>
            </motion.div>
          </Grid>

          {/* Image */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Box
                component="img"
                src="https://via.placeholder.com/500x300"
                alt="Product"
                sx={{ width: '100%', borderRadius: 2 }}
              />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Banner;
