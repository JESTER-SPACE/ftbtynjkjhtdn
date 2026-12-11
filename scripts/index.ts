import { buy, cancel } from "./genPhone"
import { validate } from "./validate"
import { report } from "./report"

const checked: string[] = []
async function check() {
    const obtained:string[] = []
    // ["+6285804260891","+6285167945291","+6285804260891","+6285122515974","+6285124720348","+6285745772035","+6285643971348","+6285166510210"]
    const { id, phone } = await buy()
    if (checked.includes(phone) || obtained.includes(phone)) {
        await cancel(id)
        return await check()
    }

    checked.push(phone)

    const isValid = await validate(phone)
    if (isValid) {
        await report(`ACCOUNT FOUND HURRY !!!`)
        return true
    } else {
        await cancel(id)
        return await new Promise<boolean>((resolve, reject) => {
            setTimeout(async () => {
                const isValid = await check()
                if (isValid) {
                    resolve(true)
                } else {
                    reject()
                }
            }, 15000);
        })
    }

}

check()