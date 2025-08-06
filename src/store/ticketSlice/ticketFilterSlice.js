import { createSlice } from "@reduxjs/toolkit";



const ticketFilterSlice = createSlice({
    name: 'ticketFilter',
    initialState: {
        ticket_status: null,
        year: null,
        priority: null,
        amc_status: null,
        service_type_id: null,
        service_subtype_id: null,
        client_id: null,
        technician_id: null,
        data: null,
        loading: false,
        error: null
      },
      reducers: {
    
    
        setTicketStatus: (state, action) => {
          console.log("Payload", action.payload); 
          console.log("old ticket status", action.payload); 
    
          state.ticket_status = action.payload;
        },
        setYear: (state, action) => {
          state.year = action.payload;
          console.log("old ticket year", action.payload); 

        },
        setPriority: (state, action) => {
          state.priority = action.payload;
          console.log("old ticket Priority", action.payload); 

        },
        setAmcStatus: (state, action) => {
          state.amc_status = action.payload;
          console.log("old ticket AMC status", action.payload); 

        },
        setFilterServiceTypeId: (state, action) => {
          state.service_type_id = action.payload;
        console.log("old service typeid", action.payload); 

        },
        setClientId: (state, action) => {
          state.client_id = action.payload;
          console.log("old ticket status", action.payload); 

        },
        setTechnicianId: (state, action) => {
          state.technician_id = action.payload;
        },
        setFilterSubServiceTypeId: (state, action) => {
          state.service_subtype_id=action.payload;
          
        }
      },
})


export const {
  setTicketStatus,
  setYear,
  setPriority,
  setAmcStatus,
  setFilterServiceTypeId,
  setClientId,
  setTechnicianId,
  setFilterSubServiceTypeId
} = ticketFilterSlice.actions;

export default ticketFilterSlice.reducer;
