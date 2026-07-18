"use client";

import { useAuth } from "@clerk/nextjs";

export default function TestPage() {

    const { getToken, userId } = useAuth();


    async function getClerkToken(){

        const token = await getToken();

        console.log(token);
        console.log(userId);

    }


    return (
        <button onClick={getClerkToken}>
            Get Token
        </button>
    );
}