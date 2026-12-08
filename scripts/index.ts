import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"

async function check(phone: string) {
    const payload = `av=0&__d=www&__user=0&__a=1&__req=n&__hs=20795.HYP%3Ainstagram_web_pkg.2.1...0&dpr=1&__ccg=EXCELLENT&__rev=1057913156&__s=fukpq4%3Axc3c8r%3Au3687a&__hsi=7716955857828750352&__dyn=7xe6E5q5U5ObwKBAg5S1Dxu13w8CewSwMwNw9G2S0lW4o0B-q1ew6ywaq0yE7i0n24o5-1ywOwv89k2C1FwnE6a0D85m1mxe0EUjwGzEaE2iwNwmE2eU5O0HU1IEGdwtU662O0Lo6-3u2WE3GwHwr86C1mzo5XhA6bwg8rAwHxW1ow8q0EoK9x60luawuU6K0DE2swRwoE4G&__csr=j8r2A23OEQGPihOth4N2jgz9kr4Rkjl5l5J4AJuBiZbcy9eFt2BzpbDBgKF4m8IyFtLrYwxmmqAjbltXptaB8ztannbX9AG8vRIyhBszqZqQ-J2GCDgx7BGt4CxmVpkUKQu-haEiUCu2K2613x26ykFojxe2e5ElyFaXAx21jzFEZ93Uyiip7zUy6WUSah85K2zK2G390LzU841Pg3hxG2e00sfYwhw1J10TwPx4E0qtm0l0w7-u3p1y1Po0nNwcat0HgkBdw1xu9wl601aNw0u6U&__hsdp=n10wl5sI4AiBNkbCgqc8xqf4wjpEJ8wULg9hgqKq2iOxB1l0HwAxS2Yx834h2w2BU0enU0We04Bo1dEy0bHw0Daw&__hblp=05AxC13xSVE2LxSl0i82SwpE5a1SzUkwOzo3zxO0Fo1hE0xu582Kwdeq0Go3szU0RS5U8U0jOw2eU1R80xa1SwSwmU460edwde0Ep8uDwUw2Zo0yS0syE3vx-7ogw9K&__sjsp=n10wl5sI4A-BNkvep1EMy5EYi1dCyQCfbQ2kk6HCwAIEpglg527obO4wch4a0anw&__comet_req=7&lsd=AdQ-XSUyEkc-wmDfXC-ztFQ1bis&jazoest=22342&__spin_r=1057913156&__spin_b=trunk&__spin_t=1796743799&__crn=comet.igweb.PolarisCAAIGLoginHomepageRoute&qpl_active_flow_ids=175125627%2C516759801&fb_api_caller_class=RelayModern&fb_api_req_friendly_name=useCDSWebLoginMutation&server_timestamps=true&variables=%7B%22input%22%3A%7B%22actor_id%22%3A%220%22%2C%22client_mutation_id%22%3A%224%22%2C%22access_flow_version%22%3A%22pre_mt_behavior%22%2C%22account_recovery_entry_point%22%3Anull%2C%22app%22%3A%22instagram%22%2C%22auth_domain_data_key%22%3Anull%2C%22caa_login_request_extra_info%22%3A%7B%22ab_test_data%22%3A%22%22%2C%22shared_prefs_data%22%3A%22%22%2C%22cuid%22%3A%22%22%2C%22guid%22%3A%22f9e59a1d415028e86%22%2C%22jazoest%22%3A%22%22%2C%22lgndim%22%3A%22%22%2C%22lgnjs%22%3A%221796743803%22%2C%22lgnrnd%22%3A%22%22%2C%22locale%22%3A%22%22%2C%22login_source%22%3A%22caa_login%22%2C%22lsd%22%3A%22%22%2C%22next%22%3A%22%22%2C%22prefill_contact_point%22%3A%22%22%2C%22prefill_source%22%3A%22%22%2C%22prefill_type%22%3A%22%22%2C%22skstamp%22%3A%22%22%2C%22timezone%22%3A%22%22%7D%2C%22credential_type%22%3A%22password%22%2C%22dyi_job_id%22%3A%22%22%2C%22enc_password%22%3A%7B%22sensitive_string_value%22%3A%22%23PWD_BROWSER%3A10%3A1796744132%3AAQ9QAMSwqf6qiuNihmTdk0aR9ScNuwrwS1mRGP0I0R85irNnYsVnm7uOD5Xp5FfelDOip%2BrSpi0xYX3YHB2LI%2BvjauAVqVugrTDBRJ9BDaHopdjA2ogkIG75jsKxJLrQwo3DowLMo1zSDjU%3D%22%7D%2C%22event_request_id%22%3A%228c147f06-5969-42ea-a7ea-8b46909f9879%22%2C%22identifier%22%3A%22${phone}%22%2C%22ig_web_device_id%22%3A%226520E222-5FEC-4FEE-90C4-3FC78A6738AA%22%2C%22initial_request_id%22%3A%221%22%2C%22lids%22%3Anull%2C%22login_source%22%3A%22COMET_HEADERLESS_LOGIN%22%2C%22next%22%3Anull%2C%22passkey_payload%22%3Anull%2C%22password%22%3A%7B%22sensitive_string_value%22%3A%22%23PWD_BROWSER%3A10%3A1796744132%3AAQ9QAMSwqf6qiuNihmTdk0aR9ScNuwrwS1mRGP0I0R85irNnYsVnm7uOD5Xp5FfelDOip%2BrSpi0xYX3YHB2LI%2BvjauAVqVugrTDBRJ9BDaHopdjA2ogkIG75jsKxJLrQwo3DowLMo1zSDjU%3D%22%7D%2C%22persistent%22%3Atrue%2C%22query_params%22%3A%22%7B%7D%22%2C%22trusted_device_records%22%3A%22%7B%7D%22%2C%22use_uid_to_login%22%3Afalse%2C%22waterfall_id%22%3A%22444e08ef-7f8b-4ecb-a4f2-b0fed6babd2d%22%7D%2C%22scale%22%3A1%7D&doc_id=28610511871940857&fb_api_analytics_tags=%5B%22qpl_active_flow_ids%3D175125627%2C516759801%22%5D`
    const config: WorkerConfig = {
        urls: { ig: 'https://www.instagram.com/api/graphql' },
        requestConfig: {
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                "origin": "https://www.instagram.com",
                "Referer": "https://www.instagram.com/",
                "x-asbd-id": "359341",
                "x-fb-entry-nonce": "q1VRQWMK",
                "x-fb-friendly-name": "useCDSWebLoginMutation",
                "x-fb-lsd": "AdQ-XSUyEkc-wmDfXC-ztFQ1bis",
                "x-ig-app-id": "936619743392459",
                "x-ig-max-touch-points": "0",
            },
            responseType: "json",

            method: "POST",
            body: payload
        }
    }

    const userInfo = await worker(config)

    const account = userInfo.ig?.data?.caa_login_web?.error_code as null | number
    if (account == 1348009) {
        console.log(`ACCOUNT ${phone} IS VALID ...`);
    } else {
        console.log(JSON.stringify(userInfo));

    }
}

let i = 0
async function validate() {
    const phones = [
        '+12423333355',
        '+15550101234',
        '+15550198765',
        'thedebatebrief',
        'debatesdaily',
        '+12025550148',
        '+13105550192',
        'theflashpoint88',

    ]
    await check(phones[i])
    i++
    if (i < phones.length) {
        validate()
    }


}





validate()