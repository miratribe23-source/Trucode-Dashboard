import { createSlice } from "@reduxjs/toolkit";
const preventiveFilterSlice = createSlice({
    name: 'preventiveFilter',
    initialState: {
        ticket_status: null,
        year: null,
        priority: null,
        // amc_status: null,
        // service_type_id: null,
        // service_subtype_id: null,
        client_id: null,
        technician_id: null,
        // data: null,
        // loading: false,
        // error: null
      },
      reducers: {

        setTicketStatus: (state, action) => {
          console.log("Payload status", action.payload); 
    
          state.ticket_status = action.payload;
        },

        setYear: (state, action) => {
          state.year = action.payload;

          console.log("payload.year ",action.payload)
        },
        setPriority: (state, action) => {
          state.priority = action.payload;
          console.log("payload.priority ",action.payload)
        },

        // setAmcStatus: (state, action) => {
        //   state.amc_status = action.payload;
        //   console.log("payload.status ",action.payload)
        // },
        // setServiceTypeId: (state, action) => {
        //   state.service_type_id = action.payload;
        //   console.log("payload.data in the store reached ",action.payload)
        // },
        setClientId: (state, action) => {
          if(action.payload!=null){
            state.client_id = action.payload.id;
          }
          else{

            state.client_id = action.payload;
          }
          console.log("payload.client ", state.client_id)
          
        },

        setTechnicianId: (state, action) => {
          if(action.payload!=null){
          state.technician_id = action.payload.id;
          }
          else{
            state.technician_id = action.payload;

          }
          console.log("payload.technician ",state.technician_id)
        },
        
      },
})

export const {
  setTicketStatus,
  setYear,
  setPriority,
  setClientId,
  setTechnicianId
} = preventiveFilterSlice.actions;


export default preventiveFilterSlice.reducer;