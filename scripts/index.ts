import { buy, cancel } from "./genPhone"
import { validate } from "./validate"
import { report } from "./report"

async function check() {
    const { id, phone } = await buy()
    // const isValid = await validate(phone)
    // if (isValid) {
    //     await report(`ACCOUNT FOUND HURRY !!!`)
    // }else{
    //     await cancel(id)
    // }

}

check()