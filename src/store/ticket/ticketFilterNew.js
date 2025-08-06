import { createSlice } from "@reduxjs/toolkit";



const ticketFilterNewSlice = createSlice({
    name: 'NewticketFilter',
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
    
    
        setNewTicketStatus: (state, action) => {
          console.log("the new status", action.payload); 
          state.ticket_status = action.payload;
        },
        setNewYear: (state, action) => {
         console.log("the new year", action.payload); 
          state.year = action.payload;
        },
        setNewPriority: (state, action) => {
          state.priority = action.payload;
          console.log("the new Priority", action.payload); 

        },
        setNewAmcStatus: (state, action) => {
          state.amc_status = action.payload;
          console.log("the new AMC Status", action.payload); 

        },
        setNewServiceTypeId: (state, action) => {
          state.service_type_id = action.payload;
          console.log("the new Service Id", action.payload); 

        },
        setNewClientId: (state, action) => {
          state.client_id = action.payload;
         console.log("the new Client Id", action.payload); 

        },
        setNewTechnicianId: (state, action) => {
          state.technician_id = action.payload;
          console.log("the new technician Id", action.payload); 

        },
        setNewSubServiceTypeId: (state, action) => {
          
        }
      },
})


export const {
  setNewTicketStatus,
  setNewYear,
  setNewPriority,
  setNewAmcStatus,
  setNewServiceTypeId,
  setNewClientId,
  setNewTechnicianId
} = ticketFilterNewSlice.actions;

export default ticketFilterNewSlice.reducer;
