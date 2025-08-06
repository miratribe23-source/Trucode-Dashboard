import React, { useContext, useEffect, useState } from 'react';
import { updateUserAPI } from '../../api_services/authenticationService';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { LoginContext } from '../../contexts/loginContext';

const Setting = () => {
  const navigate = useNavigate();
  const { setIsUserLoggedIn } = useContext(LoginContext);
  const[currentUserId, setCurrentUserId] = useState();
  const [updateData, setUpdateData] = useState({
    mobile_number: '',
    password: '',
    password_confirmation: '',
  });

  const [errors, setErrors] = useState({
    mobile_number: '',
    password: '',
    password_confirmation: '',
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.mobile_number) {
      setUpdateData((prev) => ({ ...prev, mobile_number: user.mobile_number }));
      setCurrentUserId(user?.id);
    }
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    let newVal = value;

    // Mobile Number logic
    if (id === 'mobile_number') {
      // Prevent more than 10 digits
      if (newVal.length > 10) return;
      if (!/^\d*$/.test(newVal)) return; // Only allow digits

      setUpdateData((prev) => ({ ...prev, [id]: newVal }));

      if (newVal.length !== 10) {
        setErrors((prev) => ({
          ...prev,
          mobile_number: 'Mobile number must be exactly 10 digits',
        }));
      } else {
        setErrors((prev) => ({ ...prev, mobile_number: '' }));
      }
    }

    // Password logic
    else if (id === 'password') {
      setUpdateData((prev) => ({ ...prev, password: newVal }));

      if (newVal.length < 6) {
        setErrors((prev) => ({
          ...prev,
          password: 'Password must be at least 6 characters',
        }));
      } else {
        setErrors((prev) => ({ ...prev, password: '' }));
      }

      // Check confirm password if exists
      if (updateData.password_confirmation && newVal !== updateData.password_confirmation) {
        setErrors((prev) => ({
          ...prev,
          password_confirmation: 'Passwords do not match',
        }));
      } else {
        setErrors((prev) => ({ ...prev, password_confirmation: '' }));
      }
    }

    // Confirm Password logic
    else if (id === 'password_confirmation') {
      setUpdateData((prev) => ({ ...prev, password_confirmation: newVal }));

      if (newVal !== updateData.password) {
        setErrors((prev) => ({
          ...prev,
          password_confirmation: 'Passwords do not match',
        }));
      } else {
        setErrors((prev) => ({ ...prev, password_confirmation: '' }));
      }
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (
      !errors.mobile_number &&
      !errors.password &&
      !errors.password_confirmation &&
      updateData.mobile_number &&
      updateData.password &&
      updateData.password_confirmation
    ) {
      console.log('Final data:', updateData);
      const response =  await updateUserAPI(updateData, currentUserId);
      console.log("REsponse", response);
      if (response.status == 200) {
        Swal.fire({
            title: `Success`,
            text: "User Updated Successfully",
            icon: "success",
            draggable: true,
        });
        
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
        setIsUserLoggedIn(false);
        // navigate("/Productlist")
    } else {
        Swal.fire({
            text: `${response.response.data.errors}`,
            icon: "error",
            draggable: true,
        });
    }
    } else {
      alert('Please fix errors before submitting.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <p className="xs:text-xl text-lg font-normal sm:text-xl">User Settings</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Mobile Number */}
          <div>
            <label className="block text-sm text-gray-600">Mobile Number</label>
            <input
              type="text"
              id="mobile_number"
              value={updateData.mobile_number}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                errors.mobile_number ? 'border-red-500' : 'border-gray-300'
              } p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary`}
              placeholder="Update mobile number"
              required
            />
            {errors.mobile_number && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile_number}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-600">New Password</label>
            <input
              type="password"
              id="password"
              value={updateData.password}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              } p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary`}
              placeholder="Enter your new password"
              required
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-600">Confirm Password</label>
            <input
              type="password"
              id="password_confirmation"
              value={updateData.password_confirmation}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                errors.password_confirmation ? 'border-red-500' : 'border-gray-300'
              } p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary`}
              placeholder="Re-enter your new password"
              required
            />
            {errors.password_confirmation && (
              <p className="text-red-500 text-xs mt-1">{errors.password_confirmation}</p>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-white"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Setting;
