import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data;
});

const savedState = JSON.parse(sessionStorage.getItem("productFilters")) || {
  search: "",
  page: 0,
  rowsPerPage: 5,
};

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
    error: null,
    search: savedState.search,
    page: savedState.page,
    rowsPerPage: savedState.rowsPerPage,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 0;
      sessionStorage.setItem(
        "productFilters",
        JSON.stringify({
          search: state.search,
          page: state.page,
          rowsPerPage: state.rowsPerPage,
        })
      );
    },
    setPage: (state, action) => {
      state.page = action.payload;
      sessionStorage.setItem(
        "productFilters",
        JSON.stringify({
          search: state.search,
          page: state.page,
          rowsPerPage: state.rowsPerPage,
        })
      );
    },
    setRowsPerPage: (state, action) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
      sessionStorage.setItem(
        "productFilters",
        JSON.stringify({
          search: state.search,
          page: state.page,
          rowsPerPage: state.rowsPerPage,
        })
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSearch, setPage, setRowsPerPage } = productSlice.actions;
export default productSlice.reducer;
