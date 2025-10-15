import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Axios } from "../service/axios";
import { endPoints } from "../core/endPoints";

// export const login = createAsyncThunk("auth/login", async (credentials) => {
//   const res = await Axios.post(endPoints.login, credentials);
//   return res.data;
// });
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await Axios.post(endPoints.login, credentials);
      return res?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || error.message);
    }
  }
);

// export const register = createAsyncThunk("auth/register", async (user) => {
//   try {
//     const res = await Axios.post(endPoints.register, user);
//     return res.data;
//   } catch (error) {
//     return error.message;
//   }
// });
export const register = createAsyncThunk(
  "auth/register",
  async (user, { rejectWithValue }) => {
    try {
      const res = await Axios.post(endPoints.register, user);
      return res?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || error.message);
    }
  }
);


const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, error: null },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        console.log('action.payload.data: ', action.payload);
        state.user = action.payload.data;
        state.token = action.payload.data.auth_token;

        localStorage.setItem(
          "auth_token",
          JSON.stringify(action.payload.data.auth_token)
        );
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.data;
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});
export const { logout } = authSlice.actions;
export default authSlice.reducer;
