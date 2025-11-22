import { NextRequest, NextResponse } from 'next/server';
import { processMessage } from '@/lib/process-message';

// Verify webhook (GET)
export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const mode = searchParams.get('hub.mode');
    const token = searchParams.get('hub.verify_token');
    const challenge = searchParams.get('hub.challenge');

    const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || 'migraine-tracker-token';

    if (mode && token) {
        if (mode === 'subscribe' && token === verifyToken) {
            console.log('WEBHOOK_VERIFIED');
            return new NextResponse(challenge, { status: 200 });
        } else {
            return new NextResponse('Forbidden', { status: 403 });
        }
    }
    return new NextResponse('Bad Request', { status: 400 });
}

// Handle incoming messages (POST)
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        console.log('Incoming webhook:', JSON.stringify(body, null, 2));

        // Check if it's a WhatsApp status update or message
        if (body.object) {
            if (
                body.entry &&
                body.entry[0].changes &&
                body.entry[0].changes[0] &&
                body.entry[0].changes[0].value.messages &&
                body.entry[0].changes[0].value.messages[0]
            ) {
                const message = body.entry[0].changes[0].value.messages[0];
                const from = message.from;
                const type = message.type;
                let content: string | Buffer = '';
                let mimeType: string | undefined;

                if (type === 'text') {
                    content = message.text.body;
                } else if (type === 'image') {
                    const mediaId = message.image.id;
                    // TODO: Fetch media from WhatsApp API using mediaId
                    content = `[Image ID: ${mediaId}]`;
                }

                console.log(`Received ${type} from ${from}`);

                // Process asynchronously
                processMessage(from, type, content, mimeType).catch(err => console.error(err));
            }
            return new NextResponse('EVENT_RECEIVED', { status: 200 });
        } else {
            return new NextResponse('Not Found', { status: 404 });
        }
    } catch (error) {
        console.error('Error processing webhook:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
