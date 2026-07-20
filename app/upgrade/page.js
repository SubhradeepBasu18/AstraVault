"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import AppShell from "@/components/AppShell";
import NextTopLoader from "nextjs-toploader";
import { useUser } from "@clerk/nextjs";


const plans = [
    {
        name: "FREE",
        displayName: "Free",
        storage: "5 GB",
        price: "$0",
        features: [
            "File preview",
            "Download files",
            "Basic sharing"
        ]
    },
    {
        name: "PLUS",
        displayName: "Plus",
        storage: "200 GB",
        price: "$4.99",
        features: [
            "Advanced sharing",
            "Trash recovery",
            "Priority uploads"
        ]
    },
    {
        name: "PRO",
        displayName: "Pro",
        storage: "2 TB",
        price: "$14.99",
        features: [
            "Advanced permissions",
            "Priority support",
            "Unlimited sharing"
        ]
    }
];


function formatStorage(bytes){

    if(!bytes) return "0 GB";

    const gb = bytes / (1024 * 1024 * 1024);

    if(gb < 1){
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    return `${gb.toFixed(1)} GB`;
}



export default function UpgradePage(){

    const { user, isLoaded } = useUser();

    const [profile,setProfile] = useState(null);
    const [loading,setLoading] = useState(true);


    const fetchProfile = async()=>{

        try{
            const res = await fetch("/api/profile");

            if(!res.ok){
                throw new Error("Failed to fetch profile");
            }

            const response = await res.json();
            console.log(response.data);
            
            setProfile(response.data);

        }catch(error){

            console.error(
                "Fetching profile failed:",
                error
            );

        }finally{

            setLoading(false);

        }

    };



    useEffect(()=>{

        if(user){
            fetchProfile();
        }

    },[user]);



    if(!isLoaded || loading){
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
                name:user?.fullName || "User",
                email:user?.primaryEmailAddress?.emailAddress || "",
                usedGB:
                    profile?.storageUsed
                    ? profile.storageUsed/(1024*1024*1024)
                    : 0,

                totalGB:
                    currentStorage/(1024*1024*1024)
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
                    plans.map(plan=>{
                        const active =
                            plan.name.toLowerCase() === currentPlan?.toLowerCase();

                            return (

                            <div
                                key={plan.name}
                                className={
                                    `${styles.card} ${
                                        active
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
                                    {plan.displayName}
                                </h2>

                                <div className={styles.storageLimit}>
                                    {plan.storage}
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

                                <div className={styles.divider}/>
                                <ul>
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
                                </ul>

                                <button
                                    disabled={active}
                                    className={styles.button}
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