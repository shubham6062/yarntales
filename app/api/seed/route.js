import connectDB from "@/lib/db";
import Product from "@/model/product";

export async function GET() {
  try {
    await connectDB();

    await Product.deleteMany({});

    await Product.insertMany([
  {
    title: "Crochet Panda Keychain",
    description: "Handmade crochet panda keychain",
    price: 100,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Teddy Bear Keychain",
    description: "Soft crochet teddy bear keychain",
    price: 120,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Bunny Keychain",
    description: "Cute handmade bunny keychain",
    price: 110,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Cat Plushie",
    description: "Adorable crochet cat plushie",
    price: 350,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Dog Plushie",
    description: "Handcrafted crochet dog plushie",
    price: 400,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Sunflower Bouquet",
    description: "Beautiful crochet sunflower bouquet",
    price: 500,
    category: "flowers",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Rose Bouquet",
    description: "Elegant crochet rose bouquet",
    price: 550,
    category: "flowers",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Tulip Bouquet",
    description: "Colorful crochet tulip bouquet",
    price: 520,
    category: "flowers",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Bee Keychain",
    description: "Tiny crochet bee keychain",
    price: 130,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Octopus Plushie",
    description: "Cute crochet octopus toy",
    price: 450,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Whale Plushie",
    description: "Soft crochet whale plushie",
    price: 480,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Heart Keychain",
    description: "Handmade heart-shaped keychain",
    price: 90,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Daisy Flower",
    description: "Decorative crochet daisy flower",
    price: 250,
    category: "flowers",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Penguin Plushie",
    description: "Cute crochet penguin toy",
    price: 420,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Strawberry Keychain",
    description: "Sweet crochet strawberry keychain",
    price: 110,
    category: "keychain",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Dinosaur Plushie",
    description: "Handmade crochet dinosaur plushie",
    price: 550,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Baby Yoda Doll",
    description: "Inspired crochet Baby Yoda doll",
    price: 700,
    category: "dolls",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Unicorn Plushie",
    description: "Magical crochet unicorn plushie",
    price: 650,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Snowman Doll",
    description: "Festive crochet snowman doll",
    price: 300,
    category: "dolls",
    image: "https://picsum.photos/200/300",
  },
  {
    title: "Crochet Elephant Plushie",
    description: "Soft handmade elephant plushie",
    price: 500,
    category: "plushie",
    image: "https://picsum.photos/200/300",
  },
]);

    return Response.json({
      message: "Database seeded successfully",
    });
  } catch (error) {
  console.error("SEED ERROR:", error);

  return Response.json(
    {
      error: error.message,
      stack: error.stack,
    },
    { status: 500 }
  );
}
}