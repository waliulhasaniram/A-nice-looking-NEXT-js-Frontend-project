import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers"; // Use Next.js server-side cookies

//eslint-disable-next-line
export async function GET(req: NextRequest) {
    const APP_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    
    if (!APP_URL) {
        return NextResponse.json(
            { message: 'Backend URL not configured' },
            { status: 500 }
        );
    }

    // Get cookies from the request
    const cookieStore = cookies();
    const accessToken = (await cookieStore).get('accessToken')?.value;

    if (!accessToken) {
        return NextResponse.json(
            { message: 'No access token found' }, 
            { status: 401 }
        );
    }

    try {
        const response = await fetch(`${APP_URL}/api/user`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`
            },
        });

        if (!response.ok) {
            return NextResponse.json(
                { message: 'Backend request failed' },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching user:', error);
        return NextResponse.json(
            { message: 'Error fetching user' },
            { status: 500 }
        );
    }
}