import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProduct = createAsyncThunk(
  "product/getAllProduct",
  async () => {
    const res = await axios.get("https://fakestoreapi.com/products");

    console.log("data", res.data);

    return res.data;
  }
);