import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box
} from "@mui/material";
import axios from "axios";

const CreateProduct = () => {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post("https://fakestoreapi.com/products", {
        title: product.title,
        price: Number(product.price),
        description: product.description,
        image: product.image,
        category: product.category,
      });

      console.log("products", response.data);
      setOpen(false);
      setProduct({
        title: "",
        price: "",
        description: "",
        image: "",
        category: "",
      });
    } catch (error) {
      console.error("error product:", error);
    }
  };

  return (
    <div className="p-4">
      <Box display="flex" justifyContent="flex-end" sx={{ mb: 2 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleClickOpen}
          sx={{
            position: "absolute",
            top: 100,
            right: 16,
          }}
        >
          Create Product
        </Button>
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle
          sx={{
            bgcolor: "primary.main",
            color: "white",
            textAlign: "center",
          }}
        >
          Create New Product
        </DialogTitle>

        <DialogContent className="flex flex-col gap-4 mt-6">
          <TextField
            sx={{ mb: 2, mt: 2 }}
            label="Product Title"
            name="title"
            value={product.title}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            sx={{ mb: 2, mt: 2 }}
            label="Price"
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Description"
            name="description"
            sx={{ mb: 2, mt: 2 }}
            value={product.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={3}
          />
          <TextField
            sx={{ mb: 2, mt: 2 }}
            label="Image URL"
            name="image"
            value={product.image}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            sx={{ mb: 2, mt: 2 }}
            label="Category"
            name="category"
            value={product.category}
            onChange={handleChange}
            fullWidth
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="success">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateProduct;
