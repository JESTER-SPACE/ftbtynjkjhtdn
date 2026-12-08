import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"


function buildLoginRequestConfig(
    phone: string,
    lsd: string,
    extraInfoLsd = "",
    clientMutationId = "1",
    initialRequestId = "1"
): WorkerConfig {
    const encodedLsd = encodeURIComponent(lsd);

    const variables = {
        input: {
            actor_id: "0",
            client_mutation_id: clientMutationId,
            access_flow_version: "pre_mt_behavior",
            account_recovery_entry_point: null,
            app: "instagram",
            auth_domain_data_key: null,
            caa_login_request_extra_info: {
                ab_test_data: "",
                shared_prefs_data: "",
                cuid: "",
                guid: "",
                jazoest: "",
                lgndim: "",
                lgnjs: "",
                lgnrnd: "",
                locale: "",
                login_source: "caa_login",
                lsd: extraInfoLsd,
                next: "",
                prefill_contact_point: "",
                prefill_source: "",
                prefill_type: "",
                skstamp: "",
                timezone: "",
            },
            credential_type: "password",
            dyi_job_id: "",
            enc_password: {
                sensitive_string_value:
                    "#PWD_BROWSER:10:1796744132:AQ9QAMSwqf6qiuNihmTdk0aR9ScNuwrwS1mRGP0I0R85irNnYsVnm7uOD5Xp5FfelDOip+rSpi0xYX3YHB2LI+vjauAVqVugrTDBRJ9BDaHopdjA2ogkIG75jsKxJLrQwo3DowLMo1zSDjU=",
            },
            identifier: phone,
            ig_web_device_id: "",
            initial_request_id: initialRequestId,
            lids: null,
            login_source: "COMET_HEADERLESS_LOGIN",
            next: null,
            passkey_payload: null,
            password: {
                sensitive_string_value:
                    "#PWD_BROWSER:10:1796744132:AQ9QAMSwqf6qiuNihmTdk0aR9ScNuwrwS1mRGP0I0R85irNnYsVnm7uOD5Xp5FfelDOip+rSpi0xYX3YHB2LI+vjauAVqVugrTDBRJ9BDaHopdjA2ogkIG75jsKxJLrQwo3DowLMo1zSDjU=",
            },
            persistent: true,
            query_params: "{}",
            trusted_device_records: "{}",
            use_uid_to_login: false,
            waterfall_id: "",
        },
        scale: 1,
    };

    const payload = [
        "av=0",
        "__d=www",
        "__user=0",
        "__a=1",
        "__req=n",
        "__hs=20795.HYP%3Ainstagram_web_pkg.2.1...0",
        "dpr=1",
        "__ccg=EXCELLENT",
        "__rev=1057913156",
        "__dyn=7xe6E5q5U5ObwKBAg5S1Dxu13w8CewSwMwNw9G2S0lW4o0B-q1ew6ywaq0yE7i0n24o5-1ywOwv89k2C1FwnE6a0D85m1mxe0EUjwGzEaE2iwNwmE2eU5O0HU1IEGdwtU662O0Lo6-3u2WE3GwHwr86C1mzo5XhA6bwg8rAwHxW1ow8q0EoK9x60luawuU6K0DE2swRwoE4G",
        "__csr=j8r2A23OEQGPihOth4N2jgz9kr4Rkjl5l5J4AJuBiZbcy9eFt2BzpbDBgKF4m8IyFtLrYwxmmqAjbltXptaB8ztannbX9AG8vRIyhBszqZqQ-J2GCDgx7BGt4CxmVpkUKQu-haEiUCu2K2613x26ykFojxe2e5ElyFaXAx21jzFEZ93Uyiip7zUy6WUSah85K2zK2G390LzU841Pg3hxG2e00sfYwhw1J10TwPx4E0qtm0l0w7-u3p1y1Po0nNwcat0HgkBdw1xu9wl601aNw0u6U",
        "__hsdp=n10wl5sI4AiBNkbCgqc8xqf4wjpEJ8wULg9hgqKq2iOxB1l0HwAxS2Yx834h2w2BU0enU0We04Bo1dEy0bHw0Daw",
        "__hblp=05AxC13xSVE2LxSl0i82SwpE5a1SzUkwOzo3zxO0Fo1hE0xu582Kwdeq0Go3szU0RS5U8U0jOw2eU1R80xa1SwSwmU460edwde0Ep8uDwUw2Zo0yS0syE3vx-7ogw9K",
        "__sjsp=n10wl5sI4A-BNkvep1EMy5EYi1dCyQCfbQ2kk6HCwAIEpglg527obO4wch4a0anw",
        "__comet_req=7",
        `lsd=${encodedLsd}`,
        "jazoest=22342",
        "__spin_r=1057913156",
        "__spin_b=trunk",
        "__spin_t=1796743799",
        "__crn=comet.igweb.PolarisCAAIGLoginHomepageRoute",
        "fb_api_caller_class=RelayModern",
        "fb_api_req_friendly_name=useCDSWebLoginMutation",
        "server_timestamps=true",
        `variables=${encodeURIComponent(JSON.stringify(variables))}`,
        "doc_id=28610511871940857",
    ].join("&");

    return {
        urls: { ig: "https://www.instagram.com/api/graphql" },
        requestConfig: {
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                origin: "https://www.instagram.com",
                Referer: "https://www.instagram.com/",
                "x-asbd-id": "359341",
                "x-fb-friendly-name": "useCDSWebLoginMutation",
                "x-fb-lsd": lsd,
                "x-ig-app-id": "936619743392459",
                "x-ig-max-touch-points": "0",
            },
            responseType: "json",
            method: "POST",
            body: payload,
        },
    };
}

function generateLsdToken(length = 22): string {
    // URL-safe base64-like alphabet similar to lsd tokens (e.g. "AdQ-XSUyEkc-wmDfXC-ztFQ1bis")
    const alphabet =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);

    let token = "";
    for (let i = 0; i < length; i++) {
        token += alphabet[bytes[i] % alphabet.length];
    }
    return token;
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

    const config = buildLoginRequestConfig(phones[i], generateLsdToken())
    const userInfo = await worker(config)

    const account = userInfo.ig?.data?.caa_login_web?.error_code as null | number
    if (account == 1348009) {
        console.log(`ACCOUNT ${phones[i]} IS VALID ...`);
        
    } else {
        console.log(JSON.stringify(userInfo));

    }

    i++
    if (i < phones.length) {
        validate()
    }


}





validate()