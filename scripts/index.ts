import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"
import { solveScriptedTimelock } from './solveScriptedTimelock'

async function getMacInfo() {
    const payload = 'av=0&__d=www&__user=0&__a=1&__req=1r&__hs=20793.HYP%3Ainstagram_web_pkg.2.1...0&dpr=1&__ccg=GOOD&__rev=1057606587&__dyn=7xe5Wxa13xu1syU8EKmhe3a2q1DxiFGxK7oG1-zEdF8iBxa361MwFxK4o-dy8jwpo24xS6Ehwgo5S0E42K1QwCCwjFEK4otghwLyaxBa2du17K3S0BoqggwExm3G4UOi1AwgonzoO0AE3tx612xO1yxC687O2l0Fz98cE984678-3K5E7VxK48W7p8hwLK2efK1YwCxe68hzEaE2iwzzo5G4E6SdU5Ou1dwmokykm6Ejwto5S4oux6cwVgCdwzwkUeo9UaQu0Jo4m2Cm362WF8aE4K6o9EbrxS9wr8aEfA1lzo9oO2LhA6bwn98aUuwm826wtoaUK9x6bwZwaC1vuaBwDwjo4G1zypUowloeEf8nKUlyU4K3d1Ki2G5Euw&__csr=gT1j328ihgDql9OlKnGZmnCCybRjJYyPPi7eHBl7h4RPjkt4m4uurF4WG8AFCuYwkgDzbsyC8W_9mSpRTySLypnXUx4SmBFcxGnGHqiRXUNuVVax13fjx5tybVF9uWy4kzAAGBZ8xpayt3UjzEGUPiACUyvL8RSGK9yVu48b8gzUg9Ktz4LK49fzuVp99eUg-cBKqlmm5eV9okxG4EWu6UW9Cx62ebiK2GfK1-wKUa8pwh8OdGfCAyokCKewTw1zOu091w6QwLw86HU0yW06JVC3XQ0eZwsm481uzx7eiagSFQ3cd3si1GCw5sxV0j81CE15OAhd6wNgcUko1LopqG0xE3Bw74wuC4o0htCwLzU3Cw48J8wqx-UtGubwbK0D80F900rL8c-02k25Q6t0eC5U0bqo0GK098w5Z888hy9pFjhjAebgcUUg0rhUjyK9wge3iy0q95BAchpF4h3reufx92FbCa5SEmGax2ml4BPGZ1anjBgqzUmKC6Unykaxm6o0xu8l1u9wfZ14wN0mWxhonN69o6GUjIh50uVeaUbE4atQ68dzegQkAWcoMpXyJ07vw8q7zx28l0jF8dw25yg46Sj5PFPawXpqHcGlBjp2AIhJBn8ZpzgeX4aykVst5hExi1mXiCC4abx14V9UoVGzF8K4Eixu3S5pV88UWUyeSujhoVdS78mIKayt7Kt2EWt12mGrgPCixCx8J3UtQBBYy8Qy9m8UyKq1ozoGkw6O1D81mg4C3aewk8hgG12gmo-0m-1vDskR4N185mdg6q6E7-1goqPw2B8rBEUjpU3Nwcy0hC0ecwkUx1Nx6iu8K8oox6amsubw3oU2mzE0gLC9g7a9yBA2g2So0xW0mhd1uU1j8d8Hxqm2e58b41l4UF3ox1G2GcAy9KPNgjKim8okyEGdn5pZ0pEZ6Nva8xuaN0ym6O0oQ0ahwIxiSmbwVghxe2Cfxu364Oa5Mysdz87B0GwDhbyGikEhwnA2a0xE1kUowtUchtwZFAwn8mxZ3Q264mmEwL2E3Fe4rwIw8eiU6SfCa49J0aG2loiw9u5o1Dmswxo49wWmHyEnhouxa1hwhA8yAcw6Zz8S5-ingdbwThbyAdDrBb5Unh44NIB2kbwwxDypEWl2FO4xG11zE8rDyUlO1abWHLiUJAWUGix2A8gYoQd8LuAUG7EhaxYMjwuFUS6K0Xi0iE2uyp10SgOwoQ3C2h6xAo0tu0pO5PCg66u0cgcEnwExe5e0GU39xO2B1akEdoXAwpEWiqUam0xElwpoHkWxpgQMCE6dg6i0p2&__hsdp=n2s23AkdNBl9M-5Wjkrhkqax90yqK2Ftam728K14wyI-jWoj5h8wMowiS2G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo7203gG0e7w10-0jTw2Ko097E&__hblp=1m26i0D8eUa8bGx-q1iweF1u1vg2kwOwywkUbo4u6Eqci6U425o3twwyk2m1CxW0ku0AQ15guwemq0GU3OwoF87q3e5E8oS1rAF3EPUaEC6Q2O0AU2Fyosyo2cCxS5EGp0Tximt1e2Gm1Fwzxu1Dxei2i7UkwIwKwDxuq761sxl0hobbDBJwdx0-wSCx-aCxW0JU88dEeUfrwda0UU22wgoK15ggxybCAxi4UiAK2-u222O7oO3OZ0xDwai2u2m6po9ohwbC6o5-2K4V8y0ypV4ezHKEcEph8Z0EU9oa9Q0gW2-2i1XgbE4uUeEkw43w4gwEw9m2TwBwmUbe3G3_AyUlwAyUcEsAAwjk1kwgEiwqo4K1Ew&__sjsp=n2s23AkdNBl9Tb2EnFdhJ5hEG4A29GUaBQFos8yU6uPVfFxcl4y30p62G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo72&__comet_req=7&lsd=AdQG5znqRXF5yRW6FpEZLNiwlvQ&jazoest=22378&__spin_r=1057606587&__spin_b=trunk&__spin_t=1796555061&__crn=comet.igweb.PolarisCAAIGAccountRecoverySearchRoute&qpl_active_flow_ids=516759801&fb_api_caller_class=RelayModern&fb_api_req_friendly_name=ScriptedTimelockChallengeQuery&server_timestamps=true&variables=%7B%7D&doc_id=27729863049988601&fb_api_analytics_tags=%5B%22qpl_active_flow_ids%3D516759801%22%5D';
    const npayload = new URLSearchParams(`https://gg.vvv?${payload}`)
    console.log(npayload.entries());

    const config: WorkerConfig = {
        urls: { ig: 'https://www.instagram.com/api/graphql' },
        requestConfig: {
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                origin: "https://www.instagram.com",
                referer: "https://www.instagram.com/accounts/password/reset/?ref=faqhelpindex",
                "x-asbd-id": "359341",
                "x-fb-entry-nonce": "6JddTPhe",
                "x-fb-friendly-name": "ScriptedTimelockChallengeQuery",
                "x-fb-lsd": "AdQG5znqRXF5yRW6FpEZLNiwlvQ",
                "x-ig-app-id": "936619743392459",
                "x-ig-max-touch-points": "0",
            },
            responseType: "json",
            method: "POST",
            body: payload
        }
    }

    const macInfo = await worker(config)
    return macInfo.ig
}


async function check() {
    const macInfo = await getMacInfo()
    const lowPoxInfo = macInfo.data.caa_account_recovery_content.lox_pow_challenge;
    const payload = `av=0&__d=www&__user=0&__a=1&__req=1s&__hs=20793.HYP%3Ainstagram_web_pkg.2.1...0&dpr=1&__ccg=GOOD&__rev=1057606587&__dyn=7xe5Wxa13xu1syU8EKmhe3a2q1DxiFGxK7oG1-zEdF8iBxa361MwFxK4o-dy8jwpo24xS6Ehwgo5S0E42K1QwCCwjFEK4otghwLyaxBa2du17K3S0BoqggwExm3G4UOi1AwgonzoO0AE3tx612xO1yxC687O2l0Fz98cE984678-3K5E7VxK48W7p8hwLK2efK1YwCxe68hzEaE2iwzzo5G4E6SdU5Ou1dwmokykm6Ejwto5S4oux6cwVgCdwzwkUeo9UaQu0Jo4m2Cm362WF8aE4K6o9EbrxS9wr8aEfA1lzo9oO2LhA6bwn98aUuwm826wtoaUK9x6bwZwaC1vuaBwDwjo4G1zypUowloeEf8nKUlyU4K3d1Ki2G5Euw&__csr=gT1j328ihgDql9OlKnGZmnCCybRjJYyPPi7eHBl7h4RPjkt4m4uurF4WG8AFCuYwkgDzbsyC8W_9mSpRTySLypnXUx4SmBFcxGnGHqiRXUNuVVax13fjx5tybVF9uWy4kzAAGBZ8xpayt3UjzEGUPiACUyvL8RSGK9yVu48b8gzUg9Ktz4LK49fzuVp99eUg-cBKqlmm5eV9okxG4EWu6UW9Cx62ebiK2GfK1-wKUa8pwh8OdGfCAyokCKewTw1zOu091w6QwLw86HU0yW06JVC3XQ0eZwsm481uzx7eiagSFQ3cd3si1GCw5sxV0j81CE15OAhd6wNgcUko1LopqG0xE3Bw74wuC4o0htCwLzU3Cw48J8wqx-UtGubwbK0D80F900rL8c-02k25Q6t0eC5U0bqo0GK098w5Z888hy9pFjhjAebgcUUg0rhUjyK9wge3iy0q95BAchpF4h3reufx92FbCa5SEmGax2ml4BPGZ1anjBgqzUmKC6Unykaxm6o0xu8l1u9wfZ14wN0mWxhonN69o6GUjIh50uVeaUbE4atQ68dzegQkAWcoMpXyJ07vw8q7zx28l0jF8dw25yg46Sj5PFPawXpqHcGlBjp2AIhJBn8ZpzgeX4aykVst5hExi1mXiCC4abx14V9UoVGzF8K4Eixu3S5pV88UWUyeSujhoVdS78mIKayt7Kt2EWt12mGrgPCixCx8J3UtQBBYy8Qy9m8UyKq1ozoGkw6O1D81mg4C3aewk8hgG12gmo-0m-1vDskR4N185mdg6q6E7-1goqPw2B8rBEUjpU3Nwcy0hC0ecwkUx1Nx6iu8K8oox6amsubw3oU2mzE0gLC9g7a9yBA2g2So0xW0mhd1uU1j8d8Hxqm2e58b41l4UF3ox1G2GcAy9KPNgjKim8okyEGdn5pZ0pEZ6Nva8xuaN0ym6O0oQ0ahwIxiSmbwVghxe2Cfxu364Oa5Mysdz87B0GwDhbyGikEhwnA2a0xE1kUowtUchtwZFAwn8mxZ3Q264mmEwL2E3Fe4rwIw8eiU6SfCa49J0aG2loiw9u5o1Dmswxo49wWmHyEnhouxa1hwhA8yAcw6Zz8S5-ingdbwThbyAdDrBb5Unh44NIB2kbwwxDypEWl2FO4xG11zE8rDyUlO1abWHLiUJAWUGix2A8gYoQd8LuAUG7EhaxYMjwuFUS6K0Xi0iE2uyp10SgOwoQ3C2h6xAo0tu0pO5PCg66u0cgcEnwExe5e0GU39xO2B1akEdoXAwpEWiqUam0xElwpoHkWxpgQMCE6dg6i0p2&__hsdp=n2s23AkdNBl9M-5Wjkrhkqax90yqK2Ftam728K14wyI-jWoj5h8wMowiS2G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo7203gG0e7w10-0jTw2Ko097E&__hblp=1m26i0D8eUa8bGx-q1iweF1u1vg2kwOwywkUbo4u6Eqci6U425o3twwyk2m1CxW0ku0AQ15guwemq0GU3OwoF87q3e5E8oS1rAF3EPUaEC6Q2O0AU2Fyosyo2cCxS5EGp0Tximt1e2Gm1Fwzxu1Dxei2i7UkwIwKwDxuq761sxl0hobbDBJwdx0-wSCx-aCxW0JU88dEeUfrwda0UU22wgoK15ggxybCAxi4UiAK2-u222O7oO3OZ0xDwai2u2m6po9ohwbC6o5-2K4V8y0ypV4ezHKEcEph8Z0EU9oa9Q0gW2-2i1XgbE4uUeEkw43w4gwEw9m2TwBwmUbe3G3_AyUlwAyUcEsAAwjk1kwgEiwqo4K1Ew&__sjsp=n2s23AkdNBl9Tb2EnFdhJ5hEG4A29GUaBQFos8yU6uPVfFxcl4y30p62G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo72&__comet_req=7&lsd=AdQG5znqRXF5yRW6FpEZLNiwlvQ&jazoest=22378&__spin_r=1057606587&__spin_b=trunk&__spin_t=1796555061&__crn=comet.igweb.PolarisCAAIGAccountRecoverySearchRoute&qpl_active_flow_ids=516759801&fb_api_caller_class=RelayModern&fb_api_req_friendly_name=CAAIGAccountSearchViewQuery&server_timestamps=true&variables=%7B%22params%22%3A%7B%22account_recovery_entry_point%22%3Anull%2C%22event_request_id%22%3A%2279902eb2-3ca3-48f5-aabf-7d221830fe0b%22%2C%22is_threads%22%3Afalse%2C%22lox_pow_mac%22%3A%22${encodeURIComponent(lowPoxInfo.mac)}%22%2C%22lox_pow_solution%22%3A%22${encodeURIComponent(lowPoxInfo.lox_pow_solution)}%22%2C%22lox_pow_token%22%3A%22${encodeURIComponent(lowPoxInfo.lox_pow_token)}%22%2C%22next_uri%22%3A%22%22%2C%22search_query%22%3A%22%2B12063428631%22%2C%22waterfall_id%22%3A%22d7005e30-7119-4a96-b463-f682c2e7524d%22%7D%7D&doc_id=29390332890577677&fb_api_analytics_tags=%5B%22qpl_active_flow_ids%3D516759801%22%5D`;
    const npayload = new URLSearchParams(`https://gg.vvv?${payload}`)
    console.log(npayload.entries());

    const config: WorkerConfig = {
        urls: { ig: 'https://www.instagram.com/api/graphql' },
        requestConfig: {
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                origin: "https://www.instagram.com",
                referer: "https://www.instagram.com/accounts/password/reset/?ref=faqhelpindex",
                "x-asbd-id": "359341",
                "x-fb-entry-nonce": "6JddTPhe",
                "x-fb-friendly-name": "CAAIGAccountSearchViewQuery",
                "x-fb-lsd": "AdQG5znqRXF5yRW6FpEZLNiwlvQ",
                "x-ig-app-id": "936619743392459",
                "x-ig-max-touch-points": "0",
            },
            responseType: "json",
            method: "POST",
            body: payload
        }
    }

    const searchInfo = await worker(config)

    console.log(searchInfo.ig.errors);

}

// check()






// Run solver
(async () => {
    const challenge = {
        "base": "3c941775f47cc53520b48e94dc00335dd8b372078431b981b3281facda35d9ed",
        "expires_at": 1796655686,
        "iterations": 2000,
        "mac": "Q7jjGAFzblU4tgKl-jMf6-5nNFFP",
        "modulus": "9693cc100239fe2db9e2611db3c2f5f7b2a63b3d55774152b950853b5f2e8413b79aa18898bf5b9232506f66051a05229bd9d862dda2a83ca1183b33fcdf7818a4427fbd4979be196acd707ac7e24fdefeb01d82d27df43cd8f069d3f957fb53112d78d5ae8fe68e498fd4c90c6a703a00a45bf61cf40cee66eeb2b49de712aaf2d4bfee5176efe853bd70469a6c846bd485d0ae85f9ae6c6eee23045392a6628767fa7b128875bb3bd88de7b75574af037fdf2762ff5a353fcdb879561a15657d28f9b716cb4bcb15e1ce58b7622b838df2267e9913badfd620d85f8079c498bf6f2b2a6fba265bf3664cf58b3f7a3f1aa53dace9a35420a8b653e10fbc919b",
        "token": "v1.1796655086.1796655686.2000.3c941775f47cc53520b48e94dc00335dd8b372078431b981b3281facda35d9ed.8b73bedf2255e3de5dae0f58f95a057d9f727456e24d30128edba053e3d480c3"
    }
    try {
        const result = await solveScriptedTimelock(challenge);
        console.log(result);
        
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error("Solver error:", error);
    }
})();



