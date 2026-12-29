import { NextResponse } from "next/server";
import pool from "../../../../../lib/db";

export async function PUT(request: Request, {params}: {params: Promise<{id: string}>}) {
    try{
        const {id} = await params;
        const body = await request.json();
        const {name, description, price, stock, categories_id} =body;
        const result = await pool.query(
            `UPDATE products SET name = $1, description =$2, price = $3, stock = $4, categories_id = $5 WHERE id = $6 RETURNING *`,
            [name, description, price, stock, categories_id, id]
        );

        if (result.rows.length === 0){
            return NextResponse.json({
                success: false, Message: "Product not found"
        },
        {
            status: 404
        })
}
        return NextResponse.json({
            success: true,
            product: result.rows[0]
        })
            
            
    
    }
    catch(error){
console.error("PUT ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Something went wrong" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: Request, {params}: {params: Promise<{id: string}>}){
    const {id} = await params;
    
    const result = await pool.query(
        `DELETE FROM products WHERE id=$1 RETURNING *`,
        [id]
    )

    if (result.rows.length === 0){
        return NextResponse.json({
            success: false, Message: "product does not exist"
        },
    {
        status: 400
    })
    }

    return NextResponse.json({
        success: true, Message: "product is deleted"
    })
}