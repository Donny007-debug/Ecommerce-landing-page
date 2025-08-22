import { Box } from "@mui/material";
import Banner from './assets/components/Banner';
import ProductList from './assets/components/ProductList'

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw", 
        overflowX: "hidden",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Banner />
      <ProductList />
    </Box>
  )
}

export default App
