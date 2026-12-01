
import { Router } from "express";
import prisma from "../prisma/client.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    // 1. Read page from query (default = 1)
    const page = Number(req.query.page) || 1;

    // 2. Set page size
    const pageSize = 10;

    // 3. Calculate skip and take
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    // 4. Fetch threads and total count simultaneously
    const [threads, total] = await Promise.all([
      prisma.thread.findMany({
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          author: {
            select: {
              name: true,
              avatarUrl: true,
            },
          },
          _count: {
            select: {
              comments: true,
            },
          },
        },
      }),

      prisma.thread.count(),
    ]);

    // 5. Check whether more pages exist
    const hasMore = total > page * pageSize;

    // 6. Send response
    res.json({
      threads,
      total,
      hasMore,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
