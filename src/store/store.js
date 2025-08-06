import { combineReducers, configureStore } from "@reduxjs/toolkit";
import technicianReducer from "./technicianSlices/technicianSlice";
import supportReducer from "./supportSlice/supportSlice";
import preDefinedReducer from "./predefinedIssueSlice/preDefinedIssueSlice";
import productReducer from "./productSlice/productSlice";
import clientReducer from "./clientSlice/clientSlice";
import serviceReducer from "./ServiceSlice/ServiceSlice";
import callLogReducer from "./callLogSlice/callLogSlice";
import videoReducer from "./videoSlice/videoSlice";
import ticketReducer from "./ticket/ticket";
import ticketrFilterReducer from "./ticketSlice/ticketFilterSlice";
import callLogFilter from "./callLogSlice/callLogFilterSlice";
import maintanceReducer from "./maintancePlanSlice/maintanceSlice";
import clientLogstatus from "./callLogSlice/clientLogStatus"
import chargableReducer from "./chargablePlanSlice/chargableSlice"
import preventiveTicketReducer from "./preventiveTicketSlice/preventiveSlice"
import serviceTicketReduer from "./amcSlice/serviceTicketSlice"
import PreventiveFiltersReducer from "./preventiveTicketSlice/PreventvieFilter";
import dashboardFilterSliceReducer from "./dashboardfilter/dashboardfilter"
import ticketFilterNewReducer from "./ticket/ticketFilterNew"
import assignTicketFilerReducer from "./ticket/assignTicketFilters"
import amcFilterReducer from "./amcSlice/amcFilter"

const reducers = combineReducers({
    technicians: technicianReducer,
    supports: supportReducer,
    preDefinedIssues: preDefinedReducer,
    products: productReducer,
    clients: clientReducer,
    service: serviceReducer,
    callLogs: callLogReducer,
    maintenance: maintanceReducer,
    callLogFilter: callLogFilter,
    videos: videoReducer,
    ticket: ticketReducer,
    ticketFilter: ticketrFilterReducer,
    dashboardFilter: dashboardFilterSliceReducer,
    clientLogstatus: clientLogstatus,
    chargablePlans:chargableReducer,
    preventiveTickets:preventiveTicketReducer,
    amcServiceTicket:serviceTicketReduer,
    // preventiveTicketFilter: PreventiveFiltersReducer,
    preventiveFilter: PreventiveFiltersReducer,
    ticketFilterNewReducer:ticketFilterNewReducer,
    assignToTechnicianFilter: assignTicketFilerReducer,
    amcFilter:amcFilterReducer,


})

const store = configureStore({
    reducer: reducers
})


export default store;