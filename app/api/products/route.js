import connectDB from "@/lib/db";
import Product from "@/model/product";

export async function GET() {
    await connectDB;
    const products = await Product.find();
    return Response.json(products);
    
}