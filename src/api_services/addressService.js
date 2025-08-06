import Swal from "sweetalert2";
// import instance from "../config/api";
const apiKey="81bb703511ef42a59b50c3134bbfc6f0"

export const fetchLatLong = async (address) => {
    console.log("fetching addresss....",address)
    try {
      const url = `https://api.opencagedata.com/geocode/v1/json?q=${address}&key=${apiKey}`;
  
      const response = await fetch(url);
       
  
      const data = await response.json();
  
      if (data.results && data.results.length > 0) {
        const { lat, lng } = data.results[0].geometry;
        return { lat, lng };
      }
       
  
    } catch (error) {
      console.error("This is the error:", error.message);
      return null;
    }
  };