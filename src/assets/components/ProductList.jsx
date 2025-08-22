
import { Box, Typography, Grid, Card, CardContent, CardMedia, Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const products = [
  {
    id: 1,
    name: 'Elite Sneakers',
    price: '$129',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 2,
    name: 'Urban Walkers',
    price: '$89',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 3,
    name: 'Trail Masters',
    price: '$149',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 4,
    name: 'Classic Kicks',
    price: '$99',
    image: 'https://unsplash.com/photos/unpaired-red-nike-sneaker-164_6wVEHfI',
  },
  {
    id: 5,
    name: 'Urban Walkers',
    price: '$89',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 6,
    name: 'Urban Walkers',
    price: '$89',
    image: 'https://via.placeholder.com/300x200',
  },
];

const ProductList = () => {
  return (
    <Box sx={{ py: 10, bgcolor: 'background.default' }}>
      <Typography variant="h4" align="center" gutterBottom>
        Featured Products
      </Typography>

      <Grid container spacing={4} justifyContent="center" sx={{ mt: 3 }}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={3}>
            <Card
              sx={{
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
              elevation={2}
            >
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
              />
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body1" color="text.secondary">
                  {product.price}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<ShoppingCartIcon />}
                  sx={{ mt: 1 }}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
