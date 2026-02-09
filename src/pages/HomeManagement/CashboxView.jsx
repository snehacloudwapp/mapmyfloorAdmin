import React from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function CashboxView() {
    const navigate = useNavigate();

    // 🔹 Static data (as provided by you)
    const cashbox = {
        senderName: "Michael",
        receiverName: "Angelo Lattas",
        amount: "$ 1",
        extraFee: "$ 0",
        cashboxType: "Unlocked",
        location: "",
        pincode: "",
        paymentMethod: "Wallet",
        openStatus: "Opened",
        expireRedemption: "Unredeem",
        cashboxStatus: "Completed",
        sentStatus: "Sent",
    };

    return (
        <>
            <PageBreadcrumb pageTitle="Cashbox Detail" />

            <div
                className="
          rounded-2xl border border-gray-200 bg-white shadow-sm
          p-4 sm:p-6 md:p-6 lg:p-4
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
        "
            >
                {/* DETAILS */}
                <Section title="User Details">
                    <Grid>
                        <Item label="Sender Name" value={cashbox.senderName} />
                        <Item label="Receiver Name" value={cashbox.receiverName} />
                        <Item label="Amount" value={cashbox.amount} />

                        <Item label="Extra Fee" value={cashbox.extraFee} />
                        <Item label="Cashbox Type" value={cashbox.cashboxType} />
                        <Item label="Location" value={cashbox.location} />

                        <Item label="Pincode" value={cashbox.pincode} />
                        <Item label="Payment Method" value={cashbox.paymentMethod} />

                        <Item label="Open Status" value={cashbox.openStatus} />
                        <Item label="Expire Redemption" value={cashbox.expireRedemption} />

                        <Item label="Cashbox Status" value={cashbox.cashboxStatus} />
                        <Item label="Sent Status" value={cashbox.sentStatus} />
                    </Grid>
                </Section>

                {/* ACTION */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 text-sm rounded bg-gray-800 text-white hover:bg-gray-900"
                    >
                        Back
                    </button>
                </div>
            </div>
        </>
    );
}

/* ===================== REUSABLE UI ===================== */

const Section = ({ title, children }) => (
    <div className="mb-10">
        <h4 className="mb-6 text-lg font-semibold text-gray-800">
            {title}
        </h4>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-32">
        {children}
    </div>
);

const Item = ({ label, value }) => (
    <div>
        <p className="mb-1 text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-800">
            {value || "-"}
        </p>
    </div>
);
