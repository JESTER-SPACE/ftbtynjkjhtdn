import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"

interface SendTelegramMessageOptions {
    botToken: string;
    chatId: string | number;
    text: string;
    parseMode?: "MarkdownV2" | "HTML";
    disableWebPagePreview?: boolean;
}

export async function report(message: string) {
    const chatId = '-5491504622'
    const botToken = process.env.R_BOT!
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const payload: Record<string, unknown> = {
        chat_id: chatId,
        text: message
    };

    const config: WorkerConfig = {
        urls: { tele: url },
        requestConfig: {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            responseType:"json"
        }
    }
    await worker(config);
}