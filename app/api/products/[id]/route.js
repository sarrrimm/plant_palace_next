import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/models/Product";
import products from "@/app/data/products";

export async function GET(req, { params }) {
  // await connectDB();
  // const products = await Product.find({});
  const { id } = await params;

  const product = products.find((x) => x._id === id);
  return NextResponse.json({ message: `GET /api/products/${id}`, product });
}
