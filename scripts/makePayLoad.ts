export interface AccountSearchParamsInput {
    searchQuery: string;
    eventRequestId?: string;
    waterfallId?: string;
    isThreads?: boolean;
    nextUri?: string;
    loxPowMac: string;
    loxPowSolution: string;
    loxPowToken: string;
    lsd: string;
    jazoest: string;
    spinTimestamp: string;
    // Session/runtime parameters captured from an active session
    hs?: string;
    rev?: string;
    s?: string;
    hsi?: string;
    dyn?: string;
    csr?: string;
    hsdp?: string;
    hblp?: string;
    sjsp?: string;
}

export function buildAccountSearchPayload(
    input: AccountSearchParamsInput
): string {
    const variables = {
        params: {
            account_recovery_entry_point: null,
            event_request_id: input.eventRequestId ?? crypto.randomUUID(),
            is_threads: input.isThreads ?? false,
            lox_pow_mac: input.loxPowMac,
            lox_pow_solution: input.loxPowSolution,
            lox_pow_token: input.loxPowToken,
            next_uri: input.nextUri ?? "",
            search_query: input.searchQuery,
            waterfall_id: input.waterfallId ?? crypto.randomUUID(),
        },
    };

    const params = new URLSearchParams({
        av: "0",
        __d: "www",
        __user: "0",
        __a: "1",
        __req: "1s",
        __hs: input.hs ?? "",
        dpr: "1",
        __ccg: "GOOD",
        __rev: input.rev ?? "1057606587",
        __s: input.s ?? "",
        __hsi: input.hsi ?? "",
        __dyn: input.dyn ?? "",
        __csr: input.csr ?? "",
        __hsdp: input.hsdp ?? "",
        __hblp: input.hblp ?? "",
        __sjsp: input.sjsp ?? "",
        __comet_req: "7",
        lsd: input.lsd,
        jazoest: input.jazoest,
        __spin_r: "1057606587",
        __spin_b: "trunk",
        __spin_t: input.spinTimestamp,
        __crn: "comet.igweb.PolarisCAAIGAccountRecoverySearchRoute",
        qpl_active_flow_ids: "516759801",
        fb_api_caller_class: "RelayModern",
        fb_api_req_friendly_name: "CAAIGAccountSearchViewQuery",
        server_timestamps: "true",
        variables: JSON.stringify(variables),
        doc_id: "29390332890577677",
        fb_api_analytics_tags: JSON.stringify(["qpl_active_flow_ids=516759801"]),
    });

    return params.toString();
}