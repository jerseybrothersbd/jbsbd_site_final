import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("jersey_brother_bd");
    const products = db.collection("products");
    
    // সব প্রোডাক্ট থেকে রিভিউ কালেক্ট করা
    const allProducts = await products.find({}).toArray();
    
    const allReviews = [];
    allProducts.forEach(product => {
      if (product.reviews && product.reviews.length > 0) {
        product.reviews.forEach(review => {
          allReviews.push({
            ...review,
            productName: product.name,
            _id: `${product._id}_${Date.now()}`
          });
        });
      }
    });
    
    // তারিখ অনুসারে সাজানো (নতুন প্রথমে)
    allReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    return Response.json(allReviews, { status: 200 });
  } catch (error) {
    return Response.json([], { status: 200 });
  }
}