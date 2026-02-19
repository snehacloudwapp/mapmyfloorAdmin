import { useState, useMemo, useEffect } from "react";
import { getBlogs, deleteBlog } from "../../api/blog";
import { useNavigate } from "react-router-dom";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import Label from "../../components/form/Label";


const ChangePassword = () => {

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.oldPassword || !formData.newPassword || !formData.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    console.log("Password Updated:", formData);
    alert("Password updated successfully 🔐");
  };

  return (
    <div className="p-4">
      <PageBreadCrumb pageTitle="Change Password" />

      <div
        className="
                    rounded-2xl border border-gray-200 bg-white shadow-sm
                    p-4 sm:p-6 md:p-6 lg:p-4
                    w-full mx-auto
                    max-w-[calc(100vw-var(--sidebar-space))]
                    transition-all duration-300 ">



        <div className="overflow-x-auto">
          <form
            onSubmit={handleSubmit}
            className="max-w-full mx-auto rounded-2xl  bg-white  space-y-5"
          >
            <h2 className="text-lg font-semibold text-gray-800">
              Change Password
            </h2>

            <Label>Old Password</Label>
            <Input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={formData.oldPassword}
              onChange={handleChange}
              error={!!error}
            />


            <Label>New Password</Label>
            <Input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              error={!!error}
            />


            <Label>Confirm Password</Label>
            <Input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!error}
              hint={error}
            />

            <div className="flex justify-end gap-3 pt-2">
              {/* <Button variant="outline" type="button">
                Cancel
              </Button> */}

              <Button variant="primary" type="submit">
                Update Password
              </Button>
            </div>
          </form>
        </div>


      </div>


    </div>
  );
};

export default ChangePassword;
