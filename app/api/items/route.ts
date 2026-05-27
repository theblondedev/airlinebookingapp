import { connectDB } from "@/app/lib/mongodb";
export async function GET() {
const mydb = await connectDB();
const mycoll = await mydb.collection("assignment2 collection flights");


 const mydocs = await mycoll
    .find({})

    .sort({ price: -1 })
    .toArray();return Response.json(mydocs);


}