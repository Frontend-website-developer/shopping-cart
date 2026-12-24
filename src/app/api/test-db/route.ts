import pool from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        const result = await pool.query("SELECT NOW()");
        return NextResponse.json({
            success: true,
            time: result.rows[0]
        });
    }
    catch(error){
        console.log(error);
        return NextResponse.json({
            success: false, message: "Database connection failed"},
            {status: 500
        });
    }
}