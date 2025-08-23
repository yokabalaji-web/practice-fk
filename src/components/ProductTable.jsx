import { useEffect } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TextField, Box, Typography, CircularProgress, TablePagination
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setSearch, setPage, setRowsPerPage } from "../redux/productSlice";

export default function ProductTable() {
  const dispatch = useDispatch();
  const { items: products, loading, error, search, page, rowsPerPage } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedProducts = filteredProducts.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box p={3} display="flex" justifyContent="center">
      <Box sx={{ width: "80%", maxWidth: 900 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 2, textAlign: "center", color: "primary.main" }}
        >
          Product List
        </Typography>

        <Box display="flex" justifyContent="flex-end" mb={2}>
          <TextField
            variant="outlined"
            label="Search by Name"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            size="small"
          />
        </Box>

        {loading && (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        )}
        {error && <Typography color="error">{error}</Typography>}

        {!loading && (
          <Paper sx={{ borderRadius: 2, boxShadow: 3 }}>
            <TableContainer>
              <Table>
                <TableHead sx={{ backgroundColor: "primary.main" }}>
                  <TableRow>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>Title</TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>Category</TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>Price</TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>Rating</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedProducts.map((product) => (
                    <TableRow key={product.id} hover>
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.title}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>₹ {product.price}</TableCell>
                      <TableCell>
                        {product.rating.rate} ⭐ ({product.rating.count})
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={filteredProducts.length}
              page={page}
              onPageChange={(e, newPage) => dispatch(setPage(newPage))}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => dispatch(setRowsPerPage(parseInt(e.target.value, 10)))}
              rowsPerPageOptions={[5, 10, 20]}
            />
          </Paper>
        )}
      </Box>
    </Box>
  );
}
