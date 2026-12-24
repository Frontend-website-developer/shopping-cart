import { Products } from "@/Data/Products";
import pool from "../../../../lib/db";
import { NextResponse } from "next/server";
import categories from "@/Components/Categories";
import { getRandomValues } from "crypto";
import { Client } from "pg";

export async function GET() {
    try {
        const result = await pool.query(
            `SELECT products.*,
            categories.name AS category_name,
            (
            SELECT JSON_AGG(
                JSON_BUILD_OBJECT(
                'id', product_images.id,
                'image_url', product_images.image_url,
                'is_primary', product_images.is_primary
                )
            )
                FROM product_images
                WHERE product_images.product_id = products.id
            ) AS Images
            FROM Products
            LEFT JOIN categories
            on products.categories_id = categories.id`
        );

        return NextResponse.json({
            success: true,
            products: result.rows
        });

    } catch (error) {
        console.error("GET ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Database query failed"
            },
            { status: 500 }
        );
    }
}

export async function POST(request: Request){
    const client = await pool.connect();
    try{
        
        const body = await request.json();

        const{
            name, description, price, stock, categories_id
        } = body;

        if(!name || name.trim() === ""){
            return NextResponse.json({
                success: false,
                Message: "Invalid Name"
            },
        {
            status: 400
        })
        }
if(price === undefined || price === null || price === "" || price <= 0){
    return NextResponse.json({
        success: false,
        Message: "Price should be greater than zero"
    },
{
    status: 400
})
}
if(stock === undefined || stock === null || stock === "" || !Number.isInteger(Number(stock)) || stock < 0){
    return NextResponse.json({
        success: false,
        Message: "stock should be non negative integer"
    },
{
    status: 400
})
}

if(categories_id === undefined || categories_id <= 0 || !Number.isInteger(Number(categories_id))){
    return NextResponse.json({
        success: false, Message: "category should be valid"
    },
{
    status: 400
})
}

const categorycheck = await pool.query(
    "SELECT id FROM categories WHERE id = $1",
    [categories_id]
);

if (categorycheck.rows.length === 0){
    return NextResponse.json({
        success: false, Message: "Category does not exist"
    },
{
    status: 400
})
}
        const result = await client.query(
            `INSERT INTO products
            (name, description, price, stock, categories_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [name, description, price, stock, categories_id]
        );
        await client.query("COMMIT");
        return NextResponse.json({
            success: true,
            product: result.rows[0]
        })
    }
    catch(error){
        await client.query("ROLLBACK")
        console.log("POST ERROR:", error);

        return NextResponse.json({
            success: false,
            message: "Product creation failed"
        },
    {
        status: 500
    })
    }
    finally{
        client.release();
    }
}