import { Injectable, Logger } from '@nestjs/common';
import * as webpush from 'web-push';
import { PrismaService } from '../prisma/prisma.service';

export interface PushPayload {
  title: string;
  body: string;
  url: string;
}

@Injectable()
export class PushService {
  private readonly logger = new Logger(PushService.name);

  constructor(private prisma: PrismaService) {
    const pub = process.env.VAPID_PUBLIC_KEY;
    const priv = process.env.VAPID_PRIVATE_KEY;
    if (!pub || !priv) {
      this.logger.warn('VAPID keys not set. Push notifications will fail. Set VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY in .env');
    } else {
      webpush.setVapidDetails('mailto:admin@example.com', pub, priv);
    }
  }

  async addSubscription(body: any) {
    if (!body?.endpoint || !body?.keys?.p256dh || !body?.keys?.auth) {
      throw new Error('Invalid subscription');
    }
    // upsert by endpoint
    await this.prisma.pushSubscription.upsert({
      where: { endpoint: body.endpoint },
      create: {
        endpoint: body.endpoint,
        p256dh: body.keys.p256dh,
        auth: body.keys.auth,
      },
      update: {
        p256dh: body.keys.p256dh,
        auth: body.keys.auth,
      },
    });
    return { ok: true };
  }

  async notifyAll(payload: PushPayload) {
    const subs = await this.prisma.pushSubscription.findMany();
    const message = JSON.stringify(payload);
    const results = await Promise.allSettled(
      subs.map((s) =>
        webpush.sendNotification(
          {
            endpoint: s.endpoint,
            keys: { p256dh: s.p256dh, auth: s.auth } as any
          },
          message
        )
      )
    );
    // cleanup gone subs
    await Promise.all(
      results.map((r, i) => {
        if (r.status === 'rejected') {
          const err: any = r.reason;
          if (err?.statusCode === 410 || err?.statusCode === 404) {
            return this.prisma.pushSubscription.delete({ where: { endpoint: subs[i].endpoint } }).catch(() => undefined);
          }
        }
        return Promise.resolve();
      })
    );
    return { sent: subs.length };
  }
}
