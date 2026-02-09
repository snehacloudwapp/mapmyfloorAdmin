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

import CompleteCashbox from "./pages/CashBoxManagement/CompleteCashbox";
import AllCashbox from "./pages/CashBoxManagement/AllCashbox";
import CashboxView from "./pages/CashBoxManagement/CashboxView";
import BankWithdrawal from "./pages/CashBoxManagement/BankWithdrawal";

import HelpCenter from "./pages/ContentManage/HelpCenter";
import Faqs from "./pages/ContentManage/Faqs";
import AddFaq from "./pages/ContentManage/AddFaq";
import EditFaq from "./pages/ContentManage/EditFaq";
import TermsCondition from "./pages/ContentManage/TermsCondition";
import PrivacyPolicy from "./pages/ContentManage/PrivacyPolicy";

import ChangePassword from "./pages/Setting/ChangePassword";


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


            {/* CashBox Management */}
            <Route path="complete-cashbox" element={<CompleteCashbox />} />
            <Route path="cashbox/view" element={<CashboxView />} />
            <Route path="all-cashbox" element={<AllCashbox />} />
            <Route path="bank-withdrawals" element={<BankWithdrawal />} />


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
