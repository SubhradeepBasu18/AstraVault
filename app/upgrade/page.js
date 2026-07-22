"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import AppShell from "@/components/AppShell";
import NextTopLoader from "nextjs-toploader";
import { useUser } from "@clerk/nextjs";


// const plans = [
//     {
//         name: "FREE",
//         displayName: "Free",
//         storage: "5 GB",
//         price: "$0",
//         features: [
//             "File preview",
//             "Download files",
//             "Basic sharing"
//         ]
//     },
//     {
//         name: "PLUS",
//         displayName: "Plus",
//         storage: "200 GB",
//         price: "$4.99",
//         features: [
//             "Advanced sharing",
//             "Trash recovery",
//             "Priority uploads"
//         ]
//     },
//     {
//         name: "PRO",
//         displayName: "Pro",
//         storage: "2 TB",
//         price: "$14.99",
//         features: [
//             "Advanced permissions",
//             "Priority support",
//             "Unlimited sharing"
//         ]
//     }
// ];


function formatStorage(bytes) {

    if (!bytes) return "0 GB";

    const gb = bytes / (1024 * 1024 * 1024);

    if (gb < 1) {
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    return `${gb.toFixed(1)} GB`;
}




export default function UpgradePage() {

    const { user, isLoaded } = useUser();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const [plans, setPlans] = useState([])


    const loadRazorpay = () => {

        return new Promise((resolve) => {

            const script = document.createElement("script");

            script.src =
                "https://checkout.razorpay.com/v1/checkout.js";


            script.onload = () => resolve(true);

            script.onerror = () => resolve(false);


            document.body.appendChild(script);

        });

    };

    const handleUpgrade = async (plan) => {


        const loaded = await loadRazorpay();

        if (!loaded) {
            alert("Failed to load Razorpay");
            return;
        }

        const res = await fetch(
            "/api/payment/create-order",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    subscriptionId: plan._id
                })
            }
        );

        const data = await res.json();

        console.log(" Data in handleUpgrade: ", data)

        if (!data.success) {
            alert(data.message);
            return;
        }

        const options = {

            key:
                process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

            amount:
                data.order.amount,

            currency:
                "INR",

            name:
                "AstraVault",

            description:
                `${plan.subscriptionPlan} Plan`,

            order_id:
                data.order.id,

            handler:
                async function (response) {

                    const verify = await fetch(
                        "/api/payment/verify",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type": "application/json"
                            },

                            body: JSON.stringify(response)
                        }
                    );


                    const result = await verify.json();
                    console.log("Result: ", result)

                    if (result.success) {
                        alert(
                            "Plan upgraded successfully"
                        );

                        fetchProfile();
                    }
                },

            prefill: {
                name: user.fullName,
                email:
                    user.primaryEmailAddress.emailAddress
            }


        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
    }

    const fetchPlans = async () => {

        try {

            const res = await fetch("/api/plans");

            const data = await res.json();

            console.log(data)

            if (data.success) {
                setPlans(data.plans);
            }

        } catch (error) {
            console.log(error);
        }

    };

    const fetchProfile = async () => {

        try {
            const res = await fetch("/api/profile");

            if (!res.ok) {
                throw new Error("Failed to fetch profile");
            }

            const response = await res.json();
            console.log(response.data);

            setProfile(response.data);

        } catch (error) {

            console.error(
                "Fetching profile failed:",
                error
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        if (user) {
            fetchProfile();
            fetchPlans();
        }
    }, [user]);

    if (!isLoaded || loading) {
        return <NextTopLoader />;
    }

    const subscription =
        profile?.subscription?.subscriptionId;


    const currentPlan =
        subscription?.subscriptionPlan || "FREE";


    const currentStorage =
        profile?.storageLimit ||
        subscription?.storageLimit?.value ||
        0;



    return (

        <AppShell
            user={{
                name: user?.fullName || "User",
                email: user?.primaryEmailAddress?.emailAddress || "",
                usedGB:
                    profile?.storageUsed
                        ? profile.storageUsed / (1024 * 1024 * 1024)
                        : 0,

                totalGB:
                    currentStorage / (1024 * 1024 * 1024)
            }}
        >


            <div className={styles.head}>

                <div>

                    <h1 className={styles.h1}>
                        Upgrade
                    </h1>


                    <p className={styles.sub}>
                        Choose a plan that fits your storage needs.
                    </p>

                </div>

            </div>




            <div className={styles.currentPlan}>


                <div>

                    <div className={styles.label}>
                        Current plan
                    </div>


                    <div className={styles.planName}>
                        {currentPlan}
                    </div>

                </div>



                <div>

                    <div className={styles.label}>
                        Storage limit
                    </div>


                    <div className={styles.storage}>
                        {currentStorage} GB
                    </div>
                </div>
            </div>

            <div className={styles.plans}>
                {
                    plans.map(plan => {
                        const active =
                            plan.subscriptionPlan.toLowerCase() === currentPlan?.toLowerCase();

                        return (

                            <div
                                key={plan.subscriptionPlan}
                                className={
                                    `${styles.card} ${active
                                        ? styles.active
                                        : ""
                                    }`
                                }
                            >
                                {
                                    active && (
                                        <span className={styles.badge}>
                                            Current
                                        </span>
                                    )
                                }

                                <h2>
                                    {plan.subscriptionPlan}
                                </h2>

                                <div className={styles.storageLimit}>
                                    {plan.storageLimit.value}
                                    {plan.storageLimit.unit}
                                </div>

                                <div className={styles.price}>
                                    {plan.price}
                                    {
                                        plan.price !== "$0" &&
                                        <span>
                                            /month
                                        </span>
                                    }
                                </div>

                                <div className={styles.divider} />
                                {/* <ul>
                                    {
                                        plan.features.map(feature=>(
                                            <li key={feature}>
                                                <span>
                                                    ✓
                                                </span>
                                                {feature}
                                            </li>
                                        ))
                                    }
                                </ul> */}

                                <button
                                    disabled={active}
                                    className={styles.button}
                                    onClick={() => handleUpgrade(plan)}
                                >
                                    {
                                        active
                                            ? "Current Plan"
                                            : "Upgrade"
                                    }

                                </button>
                            </div>
                        )
                    })
                }
            </div>
        </AppShell>
    )
}