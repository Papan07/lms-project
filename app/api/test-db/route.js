import { NextResponse } from 'next/server';
import connectToDatabase from '../../../utils/mongodb';

export async function GET() {
  try {
    await connectToDatabase();
    console.log('✅ MongoDB connection test successful');
    return NextResponse.json({ 
      success: true, 
      message: 'MongoDB connection successful' 
    });
  } catch (error) {
    console.error('❌ MongoDB connection test failed:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'MongoDB connection failed',
      error: error.message 
    }, { status: 500 });
  }
}