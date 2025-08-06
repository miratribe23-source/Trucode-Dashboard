import { createSlice } from "@reduxjs/toolkit";

const assignTicketFilter = createSlice({
  name: "assignToTechnicianFilter",
  initialState: {
    pincode: null,
    cityName: null,
    date: null,
    search: null, // ← optional: add this if using setSearch
  },
  reducers: {
    setPincode(state, action) {
      state.pincode = action.payload;
      console.log("i got your pincode ➤", action.payload);
    },
    setCityName(state, action) {
      state.cityName = action.payload;
      console.log("i got your cityName ➤", action.payload);
    },
    setDate(state, action) {
      state.date = action.payload;
      console.log("i got your Date ➤", action.payload);
    },
    setSearch(state, action) {
      state.search = action.payload;
      console.log("i got your Search ➤", action.payload);
    },
  },
});

// ✅ Exporting actions
export const { setPincode, setCityName, setDate, setSearch } = assignTicketFilter.actions;

// ✅ Exporting reducer
export default assignTicketFilter.reducer;
