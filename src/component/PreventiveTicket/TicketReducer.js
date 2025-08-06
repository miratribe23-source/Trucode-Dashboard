export const initialState = {
    data: {
      "Ticket Status": [],
      "Year": [],
      "Priority": [],
      "Client": [],
      "Technician": [],
    },
    loading: false,
    error: null,
  };
  
  const dropdownReducer = (state, action) => {
    switch (action.type) {
      case "FETCH_START":
        return { ...state, loading: true, error: null };
      case "FETCH_SUCCESS":
        return {
          ...state,
          loading: false,
          data: { ...state.data, [action.label]: action.payload },
        };
      case "FETCH_ERROR":
        return { ...state, loading: false, error: action.error };
      default:
        return state;
    }
  };
  export default dropdownReducer;