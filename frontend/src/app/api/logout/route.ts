import { NextRequest, NextResponse } from "next/server"
import Cookies from "js-cookie";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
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
        const response = await fetch(`${APP_URL}/api/logout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
        });

        if (!response.ok) {
            throw new Error(`Logout failed with status: ${response.status}`);
        }

        // Clear the cookie
        const response_with_cleared_cookie = NextResponse.json({ message: 'Logout Successful' });
        Cookies.remove('accessToken');
        
        return response_with_cleared_cookie;

    } catch (error) {
        return NextResponse.json(
            { message: error instanceof Error ? error.message : 'An error occurred' }, 
            { status: 500 }
        );
    }
}
