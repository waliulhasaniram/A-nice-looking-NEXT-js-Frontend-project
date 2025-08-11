import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  const { searchParams } = new URL(request.url);
  //console.log(searchParams)

  try {
    const response = await fetch(`${BACKEND_URL}/api/products/filter-product?${searchParams.toString()}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    console.log("routes", data)
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json(
      { 
        message: error as unknown as string || 'Backend request failed',
        stack: process.env.NODE_ENV === 'development' ? error as string : undefined
      },
      { status: 500 }
    );
  }
}