import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/Login-LOGO.png";
import { loginAPI } from "../../api_services/authenticationService";
import Swal from "sweetalert2";
import { LoginContext } from "../../contexts/loginContext";
import { getCallsupportAPI, getCallsupportIdAPI } from "../../api_services/callSupportService";

const Login = () => {
    const navigate = useNavigate(); // React Router hook for navigation
    const { setIsUserLoggedIn } = useContext(LoginContext);
    // State for phone number input
    const [phoneNumber, setPhoneNumber] = useState("");
    const [loginState, setLoginState] = useState(false);

    const [phoneNumberError, setPhoneNumberError] = useState(null); // State for phone number validation error
    const [password, setPassword] = useState(""); // State for password input

    // Handle changes in phone number input field
    const handlePhoneChange = (e) => {
        if (e.target.value.length <= 10) {
            setPhoneNumber(e.target.value); // Update phone number state
        }
        // Display an error if phone number length is less than 10 digits
        if (e.target.value.length < 10) {
            setPhoneNumberError("At least 10 digits required");
        } else {
            setPhoneNumberError(null); // Remove error when length is sufficient
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        console.log("Login Page Data--->", phoneNumber, password);
        
        // Validate phone number
        if (!phoneNumber || phoneNumber.length < 10) {
          Swal.fire({
            title: "Phone Number Required",
            icon: "error",
            draggable: true,
        });
        return;
        }

        // Validate password
        if (!password || password.length <= 0) {
          Swal.fire({
            title: "Password is Required",
            icon: "error",
            draggable: true,
        });
        return;
        }
        setLoginState(true);

        // Prepare login data
        const data = {
          mobile_number: phoneNumber,
          password: password,
      };
        console.log("Login Page Re-formatting--->", data);

        // Call login API
        const response = await loginAPI(data);
        console.log("Response", response);
        // Handle successful login
        if (response.status === 200 &&  response.data.user.status === 1) {

            localStorage.setItem("user", JSON.stringify(response.data.user)); // Store user details
            localStorage.setItem("role", response.data.user.role_id); // Store user role
            localStorage.setItem("token", response.data.user.api_token); // Store authentication token
            Swal.fire({
                title: `${response.data.message}!`,
                text:"Welcome to TruCode Dashboard",
                icon: "success",
                draggable: true,
            });
            setIsUserLoggedIn(true);
            console.log("Login Page Role Response--->",response.data.user.role_id);
            
                if(response.data.user.role_id == 1){
                    navigate("/dashboard"); // Redirect to dashboard
                }else{
                    const user_id = response.data.user.id;
                    console.log("User ID ", user_id);
                    const response2 = await getCallsupportIdAPI(user_id);
                    console.log("Response@@2-->",response2)
                    console.log("Response 2121212121-->", response2);
                    localStorage.setItem("call_support_id", response2.data.call_support_id);
                    if(response2.status == 200){
                        const call_support_id = response2.data.call_support_id;
                        const response3 = await getCallsupportAPI(call_support_id);
                        console.log("Response 3", response3);
                        localStorage.setItem("call_support", JSON.stringify(response3.data));
                    } 
                    navigate("/IssueLog"); // Redirect to issue log
                }
           
        } 
        // Handle access denied case
        else if(response.status === 200 && response.data.user.status === 0){
          Swal.fire({
            title: "Access Denied",
            icon: "error",
            draggable: true,
        });
        }
        // Handle other errors
        else {
          console.log("RESPONSE", response?.response?.data?.message);
            Swal.fire({
                title: `${response?.response?.data?.message}`,
                icon: "error",
                draggable: true,
            });
        }
        setLoginState(false);

    };

    return (
        <div>
            {/* Login Page Layout */}
            <section className="bg-gray-50 dark:bg-gray-900">
                <div className="mx-auto flex h-screen flex-col items-center justify-center px-6 py-2 lg:py-0">
                    <img src={logo} alt="Logo" className="mb-6" />
                  
                    {/* Login Card */}
                    <div className="w-full rounded-lg bg-white shadow-2xl dark:border dark:border-gray-700 dark:bg-gray-800 sm:max-w-lg md:mt-0 xl:p-0">
                        <div className="space-y-4 p-6 sm:p-8 md:space-y-6">
                            <h1 className="text-center text-xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white md:text-2xl">
                                Login to your account
                            </h1>
                            {/* Login Form */}
                            <form className="space-y-4 md:space-y-6">
                                <div>
                                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                                        Phone
                                    </label>
                                    <input
                                         type="text"
                                         inputMode="numeric" // mobile-friendly numeric keyboard
                                       pattern="\d*"
                                        value={phoneNumber}
                                        name="phone"
                                        id="phone"
                                        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-gray-900 focus:border-primary focus:ring-primary"
                                        placeholder="Phone"
                                        // onChange={handlePhoneChange} // Handle phone number change
                                          onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^\d*$/.test(value)) {
                                        handlePhoneChange(e); // allow only digits
                                            }
                                        }}
                                        required
                                    />
                                    {phoneNumberError && <p className="text-sm text-red-500">{phoneNumberError}</p>} {/* Display phone error */}
                                </div>
                                <div>
                                    <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        name="password"
                                        id="password"
                                        placeholder="Password"
                                        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-gray-900 focus:border-primary focus:ring-primary"
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                {/* Submit Button */}
                                {
                                    loginState ? 
                                    <button
                                    disabled
                                    type="submit"
                                    className="focus:ring-primary-300 w-full rounded-lg bg-gray-500 px-5 py-2.5 text-center text-sm font-medium text-white "
                                >
                                    Logging In ...
                                </button>
                                : <button
                                onClick={handleSubmit}
                                type="submit"
                                className="focus:ring-primary-300 w-full rounded-lg bg-primary px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-primary focus:outline-none focus:ring-4 dark:bg-primary dark:hover:bg-primary dark:focus:ring-primary"
                            >
                                Login
                            </button>
                                }
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;