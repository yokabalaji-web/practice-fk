import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  CircularProgress,
} from "@mui/material";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = () => {
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => {
        alert("Product deleted successfully!");
        navigate("/products");
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
        alert("Failed to delete product");
      });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return <Typography variant="h6">Product not found</Typography>;
  }

  return (
    <Box p={3}>
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          backgroundColor: "primary.main",
          py: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="h4" sx={{ color: "white", fontWeight: "bold" }}>
          Product Details
        </Typography>
        <Box sx={{ position: "absolute", top: 10, right: 20, display: "flex", gap: 1 }}>
          <Button
            variant="contained"
            color="warning"
            onClick={() => navigate(`/product/${id}/update`)}
          >
            Update
          </Button>
          <Button variant="contained" color="error" onClick={handleDelete}>
            Delete
          </Button>
        </Box>
      </Box>

      <Card sx={{ maxWidth: 600, mx: "auto", boxShadow: 4, mt: 8 }}>
        <CardMedia
          component="img"
          height="300"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: "contain", bgcolor: "#f5f5f5" }}
        />
        <CardContent>
          <Typography variant="h5" fontWeight="bold">
            {product.title}
          </Typography>
          <Typography variant="body1" sx={{ my: 2 }}>
            {product.description}
          </Typography>
          <Typography variant="h6" color="primary" fontWeight="bold">
            ₹ {product.price}
          </Typography>
        </CardContent>
      </Card>

      <Box mt={2} textAlign="center">
        <Button component={Link} to="/products" variant="contained" color="primary">
          Back to Products
        </Button>
      </Box>
    </Box>
  );
}
