import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"
import { CookieStore } from "../worker/cookie"

const cookieStore = new CookieStore({ storeId: "sms", url: "https://5sim.net/" })
const cookies = [
    `token=${process.env.SMS_KEY}; Path=/`,
    "XSRF-TOKEN=a6853df4-5c1f-46c7-8a94-b7b5764249d0; Path=/",
    "BUY_MODE=manual_buy; Path=/",
    "_cfuvid=GO70jww79bFT5eDNU6dHD4TWLpChPzbkwIrgRg2.TBE-1796750856.9851105-1.0.1.1-_fJ..3OwfRsJMUTZEglLW1hxCEFp0BEZ4gSMwftt8W8; Path=/",
    "cf_clearance=Cgf_uzG3qWViCAn_f0WhN2cz2LvUQsmNZ8P7dMYcsW-YjysOEiQP2Q0mROo8fMVNAxJWQqIz8NzuBINR_WK4jx1J6K5945HwWygtCVab8Y1fGrdoEl2yyx-IubmxohcK18EyWSA7juBgkmhlztZePaOhhb7DYk8Q2t-A9N44wK6PrrMrZjyRgwCETpbIs-vjmZRxcUaZcIhwE2nvCK165L21dzU_K9OqXHf_IrNy06jVDIVN7HWmVwT3wqrkAF0xSaP2h73wMUAFmsbvtlOSqJoCnlBpCKmecasBRcwYBJIDQSdmtTOMGogh_1HSMv7rBPnkKGSeY657H6-Kq4Auj_VhXmM2GNaT-q_kE6kozmHMg5awGD-RlSpnz4yrhHpGTNuKfvNWmBGhqbyehTx_E6bfxdq4fAUl1HCsXp5m5jI0NlLQr4RzzFaygpl721FKusQMr_T_YXq46fq86Nfw9Rqly1Ifv0mUhOPF5oG1N6rxOoXUVTIHFDSMArg5vGj6nzVw1pNVJubT2y6Cze65dEn9Fo7zuSLkB8nFWR_FTnb6nOOjHODVYgHgaimzaZn9V6f_cqf_l1Si59aJaA9OD5pFg0nxJ5OUjbqhzdBZok4qWfcObGOhozE327Im7hoDAbe0nxSr7s9JZzS3Bkd8etKkWqC5hUtffvqevujhcbjowZK_cIirF0uuK9JC3Q; Path=/",
    "__cf_bm=H_exK_hbKG3uMoa3Pq4cSGU7IpccQqhadQ5y3.hgQPQ-1796757527.4949148-1.0.1.1-rFysn163J.AIlWPMS.liGjehVK.5bAnk8UBbVqYk2niUnp_EB7OrFEoQ72tpAFMN40iCMV.TDWjbfMxb39bnz8YergOGifbKdORHgXCbZwg29qKSHng90e1_bR_3R9Ld; Path=/",
]
cookieStore.set([])
export async function buy() {
    const provider = "virtual66"
    const country = "Canada"

    const config: WorkerConfig = {
        urls: { sms: `https://5sim.net/v1/user/buy/activation/${country}/${provider}/instagram` },
        requestConfig: {
            headers: {
                "cookie": 'token=eyJhbGciOiJSUzUxMiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTcxNDUyMTEsImlhdCI6MTc5NjU0MDQxMSwicmF5IjoiZDgxOTNjM2FmMGEyYWY4NmVjYjQzODUwMDRmM2Y4NjQiLCJzdWIiOjQwNzc3MDksInhzcmYiOiJhNjg1M2RmNC01YzFmLTQ2YzctOGE5NC1iN2I1NzY0MjQ5ZDAifQ.srjJRqd9ElLAnsw7i8lR_LR9u3uevSIV7GGssKRkwKxuZb5MNMlM_dTA3_y8gNWO3vYaVp7pXkJXaPr2DFvfLesYOCGAdh8G_3QBSciJHOxRiHMgEqvUKMgz9kTkkB-z0Chb2fZ3hhGQ8OUkQCqvpHguALDbzHoAej3KCu0nw-H-R79H1ELLaAQQaL0bzc-SrNAJhCL60_s89lofwM2LqHuTlKfILqNeYa1tw3RIL5mBBBQjGWjpZ5IFQaTeKPgdCPf-a4DltPaB-4Z_8veQT194FNu0yNRg4kSdWAMabkdA7jeFPRR_cpUPMqRxz3Qkw9x6rmhQIbEs6xnpxgtj_A; XSRF-TOKEN=a6853df4-5c1f-46c7-8a94-b7b5764249d0; BUY_MODE=manual_buy; _cfuvid=GO70jww79bFT5eDNU6dHD4TWLpChPzbkwIrgRg2.TBE-1796750856.9851105-1.0.1.1-_fJ..3OwfRsJMUTZEglLW1hxCEFp0BEZ4gSMwftt8W8; cf_clearance=Cgf_uzG3qWViCAn_f0WhN2cz2LvUQsmNZ8P7dMYcsW-YjysOEiQP2Q0mROo8fMVNAxJWQqIz8NzuBINR_WK4jx1J6K5945HwWygtCVab8Y1fGrdoEl2yyx-IubmxohcK18EyWSA7juBgkmhlztZePaOhhb7DYk8Q2t-A9N44wK6PrrMrZjyRgwCETpbIs-vjmZRxcUaZcIhwE2nvCK165L21dzU_K9OqXHf_IrNy06jVDIVN7HWmVwT3wqrkAF0xSaP2h73wMUAFmsbvtlOSqJoCnlBpCKmecasBRcwYBJIDQSdmtTOMGogh_1HSMv7rBPnkKGSeY657H6-Kq4Auj_VhXmM2GNaT-q_kE6kozmHMg5awGD-RlSpnz4yrhHpGTNuKfvNWmBGhqbyehTx_E6bfxdq4fAUl1HCsXp5m5jI0NlLQr4RzzFaygpl721FKusQMr_T_YXq46fq86Nfw9Rqly1Ifv0mUhOPF5oG1N6rxOoXUVTIHFDSMArg5vGj6nzVw1pNVJubT2y6Cze65dEn9Fo7zuSLkB8nFWR_FTnb6nOOjHODVYgHgaimzaZn9V6f_cqf_l1Si59aJaA9OD5pFg0nxJ5OUjbqhzdBZok4qWfcObGOhozE327Im7hoDAbe0nxSr7s9JZzS3Bkd8etKkWqC5hUtffvqevujhcbjowZK_cIirF0uuK9JC3Q; __cf_bm=H_exK_hbKG3uMoa3Pq4cSGU7IpccQqhadQ5y3.hgQPQ-1796757527.4949148-1.0.1.1-rFysn163J.AIlWPMS.liGjehVK.5bAnk8UBbVqYk2niUnp_EB7OrFEoQ72tpAFMN40iCMV.TDWjbfMxb39bnz8YergOGifbKdORHgXCbZwg29qKSHng90e1_bR_3R9Ld',
                "x-xsrf-token": "a6853df4-5c1f-46c7-8a94-b7b5764249d0"
            },
            responseType: "json"
        }
    }

    const response = await worker(config) as { sms: { id: string, phone: string } }
    console.log(response);

    return { id: response.sms.id, phone: response.sms.phone }
}

export async function cancel(id: string) {
    const config: WorkerConfig = {
        urls: { sms: `https://5sim.net/v1/user/cancel/${id}` },
        requestConfig: {
            headers: {
                "cookie": 'token=eyJhbGciOiJSUzUxMiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTcxNDUyMTEsImlhdCI6MTc5NjU0MDQxMSwicmF5IjoiZDgxOTNjM2FmMGEyYWY4NmVjYjQzODUwMDRmM2Y4NjQiLCJzdWIiOjQwNzc3MDksInhzcmYiOiJhNjg1M2RmNC01YzFmLTQ2YzctOGE5NC1iN2I1NzY0MjQ5ZDAifQ.srjJRqd9ElLAnsw7i8lR_LR9u3uevSIV7GGssKRkwKxuZb5MNMlM_dTA3_y8gNWO3vYaVp7pXkJXaPr2DFvfLesYOCGAdh8G_3QBSciJHOxRiHMgEqvUKMgz9kTkkB-z0Chb2fZ3hhGQ8OUkQCqvpHguALDbzHoAej3KCu0nw-H-R79H1ELLaAQQaL0bzc-SrNAJhCL60_s89lofwM2LqHuTlKfILqNeYa1tw3RIL5mBBBQjGWjpZ5IFQaTeKPgdCPf-a4DltPaB-4Z_8veQT194FNu0yNRg4kSdWAMabkdA7jeFPRR_cpUPMqRxz3Qkw9x6rmhQIbEs6xnpxgtj_A; XSRF-TOKEN=a6853df4-5c1f-46c7-8a94-b7b5764249d0; BUY_MODE=manual_buy; _cfuvid=GO70jww79bFT5eDNU6dHD4TWLpChPzbkwIrgRg2.TBE-1796750856.9851105-1.0.1.1-_fJ..3OwfRsJMUTZEglLW1hxCEFp0BEZ4gSMwftt8W8; cf_clearance=Cgf_uzG3qWViCAn_f0WhN2cz2LvUQsmNZ8P7dMYcsW-YjysOEiQP2Q0mROo8fMVNAxJWQqIz8NzuBINR_WK4jx1J6K5945HwWygtCVab8Y1fGrdoEl2yyx-IubmxohcK18EyWSA7juBgkmhlztZePaOhhb7DYk8Q2t-A9N44wK6PrrMrZjyRgwCETpbIs-vjmZRxcUaZcIhwE2nvCK165L21dzU_K9OqXHf_IrNy06jVDIVN7HWmVwT3wqrkAF0xSaP2h73wMUAFmsbvtlOSqJoCnlBpCKmecasBRcwYBJIDQSdmtTOMGogh_1HSMv7rBPnkKGSeY657H6-Kq4Auj_VhXmM2GNaT-q_kE6kozmHMg5awGD-RlSpnz4yrhHpGTNuKfvNWmBGhqbyehTx_E6bfxdq4fAUl1HCsXp5m5jI0NlLQr4RzzFaygpl721FKusQMr_T_YXq46fq86Nfw9Rqly1Ifv0mUhOPF5oG1N6rxOoXUVTIHFDSMArg5vGj6nzVw1pNVJubT2y6Cze65dEn9Fo7zuSLkB8nFWR_FTnb6nOOjHODVYgHgaimzaZn9V6f_cqf_l1Si59aJaA9OD5pFg0nxJ5OUjbqhzdBZok4qWfcObGOhozE327Im7hoDAbe0nxSr7s9JZzS3Bkd8etKkWqC5hUtffvqevujhcbjowZK_cIirF0uuK9JC3Q; __cf_bm=H_exK_hbKG3uMoa3Pq4cSGU7IpccQqhadQ5y3.hgQPQ-1796757527.4949148-1.0.1.1-rFysn163J.AIlWPMS.liGjehVK.5bAnk8UBbVqYk2niUnp_EB7OrFEoQ72tpAFMN40iCMV.TDWjbfMxb39bnz8YergOGifbKdORHgXCbZwg29qKSHng90e1_bR_3R9Ld',
                "x-xsrf-token": "a6853df4-5c1f-46c7-8a94-b7b5764249d0"
            },
            responseType: "json"
        }
    }

    const response = await worker(config) as { sms: { sms: string[] } }
    console.log(response);

}