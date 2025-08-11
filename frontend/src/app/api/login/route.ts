import { NextRequest, NextResponse } from "next/server"

export async function POST (req: NextRequest){
    const APP_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    const {email, password} = await req.json();
    try {
        const response = await fetch(`${APP_URL}/api/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, password}),
    });
    if(response.ok){
            const data = await response.json();
            return NextResponse.json({message: 'Login Successful', data});
        }
        return NextResponse.json({message: 'Login Failed'}, {status: 401});
    } catch (error) {
        return NextResponse.json({ message: error instanceof Error ? error.message : 'An error occurred' }, { status: 500 });
    }

}
