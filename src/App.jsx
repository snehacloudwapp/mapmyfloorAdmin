import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Dashboard/Home";
import NotFound from "./pages/OtherPage/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'


import SignIn from "./pages/Auth/SignIn";

import UsersTable from "./pages/Users/UsersTable";

import CompleteCashbox from "./pages/PropertyManagement/CompleteCashbox";
import AllCashbox from "./pages/PropertyManagement/AllProperty";
import CashboxView from "./pages/PropertyManagement/PropertyView";
import BankWithdrawal from "./pages/PropertyManagement/BankWithdrawal";

import HelpCenter from "./pages/ContentManage/HelpCenter";
import Faqs from "./pages/ContentManage/Faqs";
import AddFaq from "./pages/ContentManage/AddFaq";
import EditFaq from "./pages/ContentManage/EditFaq";
import TermsCondition from "./pages/ContentManage/TermsCondition";
import PrivacyPolicy from "./pages/ContentManage/PrivacyPolicy";

import ChangePassword from "./pages/Setting/ChangePassword";
import AllProperty from "./pages/PropertyManagement/AllProperty";
import AllCategory from "./pages/CategoryManagement/AllCategory";
import AllEnvironment from "./pages/EnvironmentMangement/AllEnvironment";
import EditUser from "./pages/Users/EditUser";
import PropertyView from "./pages/PropertyManagement/PropertyView";
import ViewCategory from "./pages/CategoryManagement/ViewCategory";
import ViewEnvironment from "./pages/EnvironmentMangement/ViewEnvironment";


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
            <Route path="user/edit/:id" element={<EditUser />} />


            {/* CashBox Management */}
            <Route path="allpropery" element={<AllProperty />} />
            <Route path="property/view" element={<PropertyView />} />
            <Route path="complete-cashbox" element={<CompleteCashbox />} />

            <Route path="bank-withdrawals" element={<BankWithdrawal />} />

            {/* Category Management */}AllEnvironment
            <Route path="allcategory" element={<AllCategory />} />
            <Route path="category/view" element={<ViewCategory />} />

            {/* Category Management */}
            <Route path="allenviroment" element={<AllEnvironment />} />
            <Route path="allenviroment/views" element={<ViewEnvironment />} />


            {/* Other/Content Management */}
            <Route path="help-center" element={<HelpCenter />} />
            <Route path="faqs" element={<Faqs />} />
            <Route path="add/faqs" element={<AddFaq />} />
            <Route path="faqs/edit/:id" element={<EditFaq />} />
            <Route path="terms-condition" element={<TermsCondition />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />


            {/* Setting */}
            <Route path="change-password" element={<ChangePassword />} />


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
