import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/dashboard/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'

import SignIn from "./pages/auth/SignIn";

import UsersTable from "./pages/users/UsersTable";
import EditUser from "./pages/users/EditUser";
import ViewUser from "./pages/users/ViewUser";

import AllProperty from "./pages/propertyManagement/AllProperty";
import PropertyView from "./pages/propertyManagement/PropertyView";

import AllCategory from "./pages/categoryManagement/AllCategory";
import AddCategory from "./pages/categoryManagement/AddCategory";
import EditCategory from "./pages/categoryManagement/editCategory";

import AllFacilities from "./pages/facilitiesMangement/AllFacilities";
import AddFacilities from "./pages/facilitiesMangement/AddFacilities";
import ViewFacilities from "./pages/facilitiesMangement/ViewFacilitie";
import EditFacilities from "./pages/facilitiesMangement/EditFacilities";
import NotFound from "./pages/OtherPage/NotFound";


function App() {
  return (
    <>
      <Routes>
        {/* Protected Dashboard Layout */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />

            {/* Users */}
            <Route path="users" element={<UsersTable />} />
            <Route path="user/view/:id" element={<ViewUser />} />
            <Route path="user/edit/:id" element={<EditUser />} />

            {/* propertyview Management */}
            <Route path="allpropery" element={<AllProperty />} />
            <Route path="property/view/:id" element={<PropertyView />} />

            {/* Category Management */}
            <Route path="allcategory" element={<AllCategory />} />
            <Route path="addcategory" element={<AddCategory />} />
            <Route path="category/edit/:id" element={<EditCategory />} />

            {/* facilities Management */}
            <Route path="allfacilities" element={<AllFacilities />} />
            <Route path="allenviroment/views" element={<ViewFacilities />} />
            <Route path="facilities/edit/:id" element={<EditFacilities />} />
            <Route path="addfacilities" element={<AddFacilities />} />


            {/* Not Found */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>

        {/* Auth */}
        <Route path="sign-in" element={<SignIn />} />
      </Routes>


      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
}

export default App;
