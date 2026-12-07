// import { worker } from "../worker"
// import { WorkerConfig } from "../worker/types"

// async function getMacInfo() {
//     const config: WorkerConfig = {
//         urls: { ig: 'https://www.instagram.com/api/graphql' },
//         requestConfig: {
//             headers: {
//                 "content-type": "application/x-www-form-urlencoded",
//                 origin: "https://www.instagram.com",
//                 referer: "https://www.instagram.com/accounts/password/reset/?ref=faqhelpindex",
//                 "x-asbd-id": "359341",
//                 "x-csrftoken": "Wacpm8iJSIxkxVma9y6pEa",
//                 "x-fb-entry-nonce": "6JddTPhe",
//                 "x-fb-friendly-name": "ScriptedTimelockChallengeQuery",
//                 "x-fb-lsd": "AdQG5znqRXF5yRW6FpEZLNiwlvQ",
//                 "x-ig-app-id": "936619743392459",
//                 "x-ig-max-touch-points": "0",
//             },
//             responseType:"json"
//         }
//     }
    
//     const macInfo = await worker(config)
//     console.log(macInfo);
// }

console.log(process.env.SB_Url)