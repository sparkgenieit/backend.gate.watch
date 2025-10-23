import { PushService } from './push.service';
export declare class PushController {
    private readonly push;
    constructor(push: PushService);
    subscribe(body: any): Promise<{
        ok: boolean;
    }>;
}
