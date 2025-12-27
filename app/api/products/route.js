import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/models/Product";
import products from "@/app/data/products";

export async function GET(req, res) {
  // await connectDB();
  // const products = await Product.find({});
  return NextResponse.json({ message: "GET /api/products", products });
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const product = new Product({
      name: body.name || "Product",
      description: body.description || "Description",
      price: body.price || 100,
      img: body.img || "https://via.placeholder.com/150",
    });

    const createdProduct = await product.save();

    return NextResponse.json(
      { success: true, data: createdProduct },
      { status: 201 }
    );
  } catch (error) {
    console.error(`Error: ${error.message}`);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
