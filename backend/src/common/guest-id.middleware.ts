import { v4 as uuid } from "uuid";
import { Injectable, NestMiddleware } from "@nestjs/common";
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class GuestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const hasGuestId = req.cookies?.guest_id;
    if (!hasGuestId) {
      const id = uuid();
      const year = 1000 * 60 * 60 * 24 * 365; // 1 year
      res.cookie("guest_id", id, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: year,
        secure: process.env.NODE_ENV === "production",
      });
      // Set it in request for immediate use
      if (!req.cookies) req.cookies = {};
      req.cookies.guest_id = id;
    }
    next();
  }
}
