// dashboardFilterSlice.js
import { createSlice } from "@reduxjs/toolkit";


const dashboardFilterSlice = createSlice({
  name: "dashboardfilter",
  initialState: {
    ticket_status: null,
    year: null,
    priority: null,
    amc_status: null,
    service_type_id: null,
    client_id: null,
    technician_id: null,
    data: null,
    loading: false,
    error: null
  },
  reducers: {
    
    
    setTicketStatus: (state, action) => {
        console.log("Payload", payload);

      state.ticket_status = action.payload;
    },
    setYear: (state, action) => {
      state.year = action.payload;
    },
    setPriority: (state, action) => {
      state.priority = action.payload;
    },
    setAmcStatus: (state, action) => {
      state.amc_status = action.payload;
    },
    setServiceTypeId: (state, action) => {
      state.service_type_id = action.payload;
    },
    setClientId: (state, action) => {
      state.client_id = action.payload;
    },
    setTechnicianId: (state, action) => {
      state.technician_id = action.payload;
    }
  },
 
});

export const {
  setTicketStatus,
  setYear,
  setPriority,
  setAmcStatus,
  setServiceTypeId,
  setClientId,
  setTechnicianId
} = dashboardFilterSlice.actions;

export default dashboardFilterSlice.reducer;
