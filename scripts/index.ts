import { randomUUID, randomBytes } from "node:crypto";
import { worker } from "../worker";
import { WorkerConfig } from "../worker/types";

function generateBase36Token(length: number): string {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyz";
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

function generateSessionParams() {
  const s = `${generateBase36Token(6)}:${generateBase36Token(6)}:${generateBase36Token(6)}`;
  const hsi = BigInt("7716145233856191018") + BigInt(randomBytes(4).readUInt32BE(0));
  const lsd = randomBytes(18).toString("base64url");
  const jazoest = String(10000 + (randomBytes(2).readUInt16BE(0) % 89999));
  const spinT = Math.floor(Date.now() / 1000);
  const waterfallId = randomUUID();
  const eventRequestId = randomUUID();

  return {
    s,
    hsi: hsi.toString(),
    lsd,
    jazoest,
    spinT,
    waterfallId,
    eventRequestId,
  };
}

async function getMacInfo(session: ReturnType<typeof generateSessionParams>) {
  const payload = `av=0&__d=www&__user=0&__a=1&__req=1r&__hs=20793.HYP%3Ainstagram_web_pkg.2.1...0&dpr=1&__ccg=GOOD&__rev=1057606587&__s=${encodeURIComponent(session.s)}&__hsi=${encodeURIComponent(session.hsi)}&__dyn=7xe5Wxa13xu1syU8EKmhe3a2q1DxiFGxK7oG1-zEdF8iBxa361MwFxK4o-dy8jwpo24xS6Ehwgo5S0E42K1QwCCwjFEK4otghwLyaxBa2du17K3S0BoqggwExm3G4UOi1AwgonzoO0AE3tx612xO1yxC687O2l0Fz98cE984678-3K5E7VxK48W7p8hwLK2efK1YwCxe68hzEaE2iwzzo5G4E6SdU5Ou1dwmokykm6Ejwto5S4oux6cwVgCdwzwkUeo9UaQu0Jo4m2Cm362WF8aE4K6o9EbrxS9wr8aEfA1lzo9oO2LhA6bwn98aUuwm826wtoaUK9x6bwZwaC1vuaBwDwjo4G1zypUowloeEf8nKUlyU4K3d1Ki2G5Euw&__csr=gT1j328ihgDql9OlKnGZmnCCybRjJYyPPi7eHBl7h4RPjkt4m4uurF4WG8AFCuYwkgDzbsyC8W_9mSpRTySLypnXUx4SmBFcxGnGHqiRXUNuVVax13fjx5tybVF9uWy4kzAAGBZ8xpayt3UjzEGUPiACUyvL8RSGK9yVu48b8gzUg9Ktz4LK49fzuVp99eUg-cBKqlmm5eV9okxG4EWu6UW9Cx62ebiK2GfK1-wKUa8pwh8OdGfCAyokCKewTw1zOu091w6QwLw86HU0yW06JVC3XQ0eZwsm481uzx7eiagSFQ3cd3si1GCw5sxV0j81CE15OAhd6wNgcUko1LopqG0xE3Bw74wuC4o0htCwLzU3Cw48J8wqx-UtGubwbK0D80F900rL8c-02k25Q6t0eC5U0bqo0GK098w5Z888hy9pFjhjAebgcUUg0rhUjyK9wge3iy0q95BAchpF4h3reufx92FbCa5SEmGax2ml4BPGZ1anjBgqzUmKC6Unykaxm6o0xu8l1u9wfZ14wN0mWxhonN69o6GUjIh50uVeaUbE4atQ68dzegQkAWcoMpXyJ07vw8q7zx28l0jF8dw25yg46Sj5PFPawXpqHcGlBjp2AIhJBn8ZpzgeX4aykVst5hExi1mXiCC4abx14V9UoVGzF8K4Eixu3S5pV88UWUyeSujhoVdS78mIKayt7Kt2EWt12mGrgPCixCx8J3UtQBBYy8Qy9m8UyKq1ozoGkw6O1D81mg4C3aewk8hgG12gmo-0m-1vDskR4N185mdg6q6E7-1goqPw2B8rBEUjpU3Nwcy0hC0ecwkUx1Nx6iu8K8oox6amsubw3oU2mzE0gLC9g7a9yBA2g2So0xW0mhd1uU1j8d8Hxqm2e58b41l4UF3ox1G2GcAy9KPNgjKim8okyEGdn5pZ0pEZ6Nva8xuaN0ym6O0oQ0ahwIxiSmbwVghxe2Cfxu364Oa5Mysdz87B0GwDhbyGikEhwnA2a0xE1kUowtUchtwZFAwn8mxZ3Q264mmEwL2E3Fe4rwIw8eiU6SfCa49J0aG2loiw9u5o1Dmswxo49wWmHyEnhouxa1hwhA8yAcw6Zz8S5-ingdbwThbyAdDrBb5Unh44NIB2kbwwxDypEWl2FO4xG11zE8rDyUlO1abWHLiUJAWUGix2A8gYoQd8LuAUG7EhaxYMjwuFUS6K0Xi0iE2uyp10SgOwoQ3C2h6xAo0tu0pO5PCg66u0cgcEnwExe5e0GU39xO2B1akEdoXAwpEWiqUam0xElwpoHkWxpgQMCE6dg6i0p2&__hsdp=n2s23AkdNBl9M-5Wjkrhkqax90yqK2Ftam728K14wyI-jWoj5h8wMowiS2G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo7203gG0e7w10-0jTw2Ko097E&__hblp=1m26i0D8eUa8bGx-q1iweF1u1vg2kwOwywkUbo4u6Eqci6U425o3twwyk2m1CxW0ku0AQ15guwemq0GU3OwoF87q3e5E8oS1rAF3EPUaEC6Q2O0AU2Fyosyo2cCxS5EGp0Tximt1e2Gm1Fwzxu1Dxei2i7UkwIwKwDxuq761sxl0hobbDBJwdx0-wSCx-aCxW0JU88dEeUfrwda0UU22wgoK15ggxybCAxi4UiAK2-u222O7oO3OZ0xDwai2u2m6po9ohwbC6o5-2K4V8y0ypV4ezHKEcEph8Z0EU9oa9Q0gW2-2i1XgbE4uUeEkw43w4gwEw9m2TwBwmUbe3G3_AyUlwAyUcEsAAwjk1kwgEiwqo4K1Ew&__sjsp=n2s23AkdNBl9Tb2EnFdhJ5hEG4A29GUaBQFos8yU6uPVfFxcl4y30p62G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo72&__comet_req=7&lsd=${encodeURIComponent(session.lsd)}&jazoest=${encodeURIComponent(session.jazoest)}&__spin_r=1057606587&__spin_b=trunk&__spin_t=${session.spinT}&__crn=comet.igweb.PolarisCAAIGAccountRecoverySearchRoute&qpl_active_flow_ids=516759801&fb_api_caller_class=RelayModern&fb_api_req_friendly_name=ScriptedTimelockChallengeQuery&server_timestamps=true&variables=%7B%7D&doc_id=27729863049988601&fb_api_analytics_tags=%5B%22qpl_active_flow_ids%3D516759801%22%5D`;

  const config: WorkerConfig = {
    urls: { ig: "https://www.instagram.com/api/graphql" },
    requestConfig: {
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://www.instagram.com",
        referer: "https://www.instagram.com/accounts/password/reset/?ref=faqhelpindex",
        "x-asbd-id": "359341",
        "x-fb-entry-nonce": "6JddTPhe",
        "x-fb-friendly-name": "ScriptedTimelockChallengeQuery",
        "x-fb-lsd": session.lsd,
        "x-ig-app-id": "936619743392459",
        "x-ig-max-touch-points": "0",
      },
      responseType: "json",
      method: "POST",
      body: payload,
    },
  };

  const macInfo = await worker(config);
  return macInfo.ig;
}

async function check() {
  const session = generateSessionParams();
  const macInfo = await getMacInfo(session);
  const lowPoxInfo = macInfo.data.caa_account_recovery_content.lox_pow_challenge;

  const payload = `av=0&__d=www&__user=0&__a=1&__req=1s&__hs=20793.HYP%3Ainstagram_web_pkg.2.1...0&dpr=1&__ccg=GOOD&__rev=1057606587&__s=${encodeURIComponent(session.s)}&__hsi=${encodeURIComponent(session.hsi)}&__dyn=7xe5Wxa13xu1syU8EKmhe3a2q1DxiFGxK7oG1-zEdF8iBxa361MwFxK4o-dy8jwpo24xS6Ehwgo5S0E42K1QwCCwjFEK4otghwLyaxBa2du17K3S0BoqggwExm3G4UOi1AwgonzoO0AE3tx612xO1yxC687O2l0Fz98cE984678-3K5E7VxK48W7p8hwLK2efK1YwCxe68hzEaE2iwzzo5G4E6SdU5Ou1dwmokykm6Ejwto5S4oux6cwVgCdwzwkUeo9UaQu0Jo4m2Cm362WF8aE4K6o9EbrxS9wr8aEfA1lzo9oO2LhA6bwn98aUuwm826wtoaUK9x6bwZwaC1vuaBwDwjo4G1zypUowloeEf8nKUlyU4K3d1Ki2G5Euw&__csr=gT1j328ihgDql9OlKnGZmnCCybRjJYyPPi7eHBl7h4RPjkt4m4uurF4WG8AFCuYwkgDzbsyC8W_9mSpRTySLypnXUx4SmBFcxGnGHqiRXUNuVVax13fjx5tybVF9uWy4kzAAGBZ8xpayt3UjzEGUPiACUyvL8RSGK9yVu48b8gzUg9Ktz4LK49fzuVp99eUg-cBKqlmm5eV9okxG4EWu6UW9Cx62ebiK2GfK1-wKUa8pwh8OdGfCAyokCKewTw1zOu091w6QwLw86HU0yW06JVC3XQ0eZwsm481uzx7eiagSFQ3cd3si1GCw5sxV0j81CE15OAhd6wNgcUko1LopqG0xE3Bw74wuC4o0htCwLzU3Cw48J8wqx-UtGubwbK0D80F900rL8c-02k25Q6t0eC5U0bqo0GK098w5Z888hy9pFjhjAebgcUUg0rhUjyK9wge3iy0q95BAchpF4h3reufx92FbCa5SEmGax2ml4BPGZ1anjBgqzUmKC6Unykaxm6o0xu8l1u9wfZ14wN0mWxhonN69o6GUjIh50uVeaUbE4atQ68dzegQkAWcoMpXyJ07vw8q7zx28l0jF8dw25yg46Sj5PFPawXpqHcGlBjp2AIhJBn8ZpzgeX4aykVst5hExi1mXiCC4abx14V9UoVGzF8K4Eixu3S5pV88UWUyeSujhoVdS78mIKayt7Kt2EWt12mGrgPCixCx8J3UtQBBYy8Qy9m8UyKq1ozoGkw6O1D81mg4C3aewk8hgG12gmo-0m-1vDskR4N185mdg6q6E7-1goqPw2B8rBEUjpU3Nwcy0hC0ecwkUx1Nx6iu8K8oox6amsubw3oU2mzE0gLC9g7a9yBA2g2So0xW0mhd1uU1j8d8Hxqm2e58b41l4UF3ox1G2GcAy9KPNgjKim8okyEGdn5pZ0pEZ6Nva8xuaN0ym6O0oQ0ahwIxiSmbwVghxe2Cfxu364Oa5Mysdz87B0GwDhbyGikEhwnA2a0xE1kUowtUchtwZFAwn8mxZ3Q264mmEwL2E3Fe4rwIw8eiU6SfCa49J0aG2loiw9u5o1Dmswxo49wWmHyEnhouxa1hwhA8yAcw6Zz8S5-ingdbwThbyAdDrBb5Unh44NIB2kbwwxDypEWl2FO4xG11zE8rDyUlO1abWHLiUJAWUGix2A8gYoQd8LuAUG7EhaxYMjwuFUS6K0Xi0iE2uyp10SgOwoQ3C2h6xAo0tu0pO5PCg66u0cgcEnwExe5e0GU39xO2B1akEdoXAwpEWiqUam0xElwpoHkWxpgQMCE6dg6i0p2&__hsdp=n2s23AkdNBl9M-5Wjkrhkqax90yqK2Ftam728K14wyI-jWoj5h8wMowiS2G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo7203gG0e7w10-0jTw2Ko097E&__hblp=1m26i0D8eUa8bGx-q1iweF1u1vg2kwOwywkUbo4u6Eqci6U425o3twwyk2m1CxW0ku0AQ15guwemq0GU3OwoF87q3e5E8oS1rAF3EPUaEC6Q2O0AU2Fyosyo2cCxS5EGp0Tximt1e2Gm1Fwzxu1Dxei2i7UkwIwKwDxuq761sxl0hobbDBJwdx0-wSCx-aCxW0JU88dEeUfrwda0UU22wgoK15ggxybCAxi4UiAK2-u222O7oO3OZ0xDwai2u2m6po9ohwbC6o5-2K4V8y0ypV4ezHKEcEph8Z0EU9oa9Q0gW2-2i1XgbE4uUeEkw43w4gwEw9m2TwBwmUbe3G3_AyUlwAyUcEsAAwjk1kwgEiwqo4K1Ew&__sjsp=n2s23AkdNBl9Tb2EnFdhJ5hEG4A29GUaBQFos8yU6uPVfFxcl4y30p62G16pKawE8at8ycOF2r1sgQmAeqkoFVmidB926o453Q2Kay42F0lo4q1qwypo72&__comet_req=7&lsd=${encodeURIComponent(session.lsd)}&jazoest=${encodeURIComponent(session.jazoest)}&__spin_r=1057606587&__spin_b=trunk&__spin_t=${session.spinT}&__crn=comet.igweb.PolarisCAAIGAccountRecoverySearchRoute&qpl_active_flow_ids=516759801&fb_api_caller_class=RelayModern&fb_api_req_friendly_name=CAAIGAccountSearchViewQuery&server_timestamps=true&variables=%7B%22params%22%3A%7B%22account_recovery_entry_point%22%3Anull%2C%22event_request_id%22%3A%22${encodeURIComponent(session.eventRequestId)}%22%2C%22is_threads%22%3Afalse%2C%22lox_pow_mac%22%3A%22${encodeURIComponent(lowPoxInfo.lox_pow_mac)}%22%2C%22lox_pow_solution%22%3A%22${encodeURIComponent(lowPoxInfo.lox_pow_solution)}%22%2C%22lox_pow_token%22%3A%22${encodeURIComponent(lowPoxInfo.lox_pow_token)}%22%2C%22next_uri%22%3A%22%22%2C%22search_query%22%3A%22%2B12063428631%22%2C%22waterfall_id%22%3A%22${encodeURIComponent(session.waterfallId)}%22%7D%7D&doc_id=29390332890577677&fb_api_analytics_tags=%5B%22qpl_active_flow_ids%3D516759801%22%5D`;
  console.log(lowPoxInfo);

  const config: WorkerConfig = {
    urls: { ig: "https://www.instagram.com/api/graphql" },
    requestConfig: {
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://www.instagram.com",
        referer: "https://www.instagram.com/accounts/password/reset/?ref=faqhelpindex",
        "x-asbd-id": "359341",
        "x-fb-entry-nonce": "6JddTPhe",
        "x-fb-friendly-name": "CAAIGAccountSearchViewQuery",
        "x-fb-lsd": session.lsd,
        "x-ig-app-id": "936619743392459",
        "x-ig-max-touch-points": "0",
      },
      responseType: "json",
      method: "POST",
      body: payload,
    },
  };

  const searchInfo = await worker(config);
  console.log(searchInfo.ig.errors);
}

check();