require('dotenv').config();

const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.get("/products", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const category = req.query.category;
    const cursor = req.query.cursor;

    const where = {};

    if (category) {
      where.category = category;
    }

    const query = {
      where,
      take: limit,
      orderBy: [
  { created_at: "desc" },
  { id: "desc" }
]
    };

    if (cursor) {
      query.cursor = {
        id: BigInt(cursor)
      };
      query.skip = 1;
    }

    const products = await prisma.product.findMany(query);

    const formattedProducts = products.map(product => ({
      ...product,
      id: product.id.toString()
    }));

    const nextCursor =
      products.length > 0
        ? products[products.length - 1].id.toString()
        : null;

    res.json({
      products: formattedProducts,
      nextCursor
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Server error"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});