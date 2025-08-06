import { createSlice } from "@reduxjs/toolkit";

const callLogFilter = createSlice({
  name: "callLogFilter",
  initialState: {
    date_filter: null,
    month: null,
    start_date: null,
    end_date: null,
    client_id: null,
    call_support_id: null,
    status: null,
    // ticketStatus:null

  },
  reducers: {
    setDateFilter: (state, action) => {
      state.date_filter = action.payload;
      console.log("Hello date filter",action.payload)
    },
    setMonthFilter: (state, action) => {
      state.month = action.payload;
    },
    setFromDateToDateFilter: (state, action) => {
      console.log("i am saving the custom date here....",action.payload)
      state.start_date = action.payload.start;
      state.end_date = action.payload.end;
    },
    setClientFilter: (state, action) => {
      state.client_id = action.payload;
    },
    setSupportFilter: (state, action) => {
      state.call_support_id = action.payload;
    },
    setClientLogStatusFilter: (state, action) => {
      state.status = action.payload;
    },
     
  },
});

export const {
  setDateFilter,
  setMonthFilter,
  setFromDateToDateFilter,
  setClientFilter,
  setSupportFilter,
  setClientLogStatusFilter
} = callLogFilter.actions;

export default callLogFilter.reducer;
