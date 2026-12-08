import { worker } from "../worker"
import { WorkerConfig } from "../worker/types"

export async function buy() {
    const provider = "virtual66"
    const country = "Canada"

    const config: WorkerConfig = {
        urls: { buy: `https://5sim.net/v1/user/buy/activation/${country}/${provider}/instagram` },
        requestConfig: {
            headers: {
                "cookie": '_cfuvid=fxbdo1oo74jNJpla9twVEIQpwuGyP1N7_tprrRX3qk0-1796539720.4869092-1.0.1.1-CKIDbwx7CAQomKo5wRqe0wnJCdjRzPcFFLLsb3o.CuI; token=eyJhbGciOiJSUzUxMiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTcxNDUyMTEsImlhdCI6MTc5NjU0MDQxMSwicmF5IjoiZDgxOTNjM2FmMGEyYWY4NmVjYjQzODUwMDRmM2Y4NjQiLCJzdWIiOjQwNzc3MDksInhzcmYiOiJhNjg1M2RmNC01YzFmLTQ2YzctOGE5NC1iN2I1NzY0MjQ5ZDAifQ.srjJRqd9ElLAnsw7i8lR_LR9u3uevSIV7GGssKRkwKxuZb5MNMlM_dTA3_y8gNWO3vYaVp7pXkJXaPr2DFvfLesYOCGAdh8G_3QBSciJHOxRiHMgEqvUKMgz9kTkkB-z0Chb2fZ3hhGQ8OUkQCqvpHguALDbzHoAej3KCu0nw-H-R79H1ELLaAQQaL0bzc-SrNAJhCL60_s89lofwM2LqHuTlKfILqNeYa1tw3RIL5mBBBQjGWjpZ5IFQaTeKPgdCPf-a4DltPaB-4Z_8veQT194FNu0yNRg4kSdWAMabkdA7jeFPRR_cpUPMqRxz3Qkw9x6rmhQIbEs6xnpxgtj_A; XSRF-TOKEN=a6853df4-5c1f-46c7-8a94-b7b5764249d0; cf_clearance=CgdQlzKGg3KysE93iWe1Y7KXkd4fJ_sSLNs3HIqHkzG7kP_Xv6FZ7jp8eDowZWvHCrGo0tPwOSpwNYItQhjUwxF0I-WDl-vMgOHFK7oDjEOCly6FheRUNOjiV0BZyAigsyC8RmxJ2MRCKoiVetfCs7DrdanUuqwKy1vQUcx4xbksNgtF5kdGBAxeTPyk7GXVJooIibiLqODYICt2Taz_e9gk9y2YmAGtExzQtpb8FsHjEZLyAL2Yag8nnkI9UOqJsJZTk0txKScISM0LUoyUIYM9_SPVFk_R6feY0nrFRUbQMgGpdQjfGRSTbbKQqg4Iyx9hMpzSeN1NkOWWTbhbQWltmxkyTYRh9qzSb_3s60tGUdGTAJKxCUR1L1uzb26KPCQq_x-yU2JmMVLXocgSBMUYqYuGOeU_QMTIYFMByc5gvtoUP7gcTpXzlwiZbQxR_z4OnFLaM0bGqvvO1gYno9alM69g6cMkqFqtf0H-0ogOGKjZwNJz85RroGrwjZT4YWku2iYwSfz2TTgLF2pAjnkAAeHFggP3hc6V1Ixgke7xbrmlh2_ze8slYwiHGockhxghd3KDre0rKLDptnShESu5An2OicnS4wdAuu9u; __cf_bm=XPG2BtT7o06BGw_aiHStHXgsElbhdhBIUjahoWqZpk4-1796540472.8296154-1.0.1.1-fvKGKTqAz.oZDnFI8frn1Y8Fxdj9aQssM_GLt9mYnJDiIKqm9GQQpU3bx1rVVV6YWDMc5gFMRD6qh1UhvLwmi3AMqKHHJfEeedBvc3J.V9afGbH.MQxa8ODO16Krl5O7',
                "x-xsrf-token": "a6853df4-5c1f-46c7-8a94-b7b5764249d0"
            },
            responseType: "json"
        }
    }

    const response = await worker(config) as { buy: { id: string, phone: string } }
    console.log(response);

    return { id: response.buy.id, phone: response.buy.phone }
}

export async function cancel(id: string) {
    const config: WorkerConfig = {
        urls: { buy: `https://5sim.net/v1/user/cancel/${id}` },
        requestConfig: {
            headers: {
                "cookie": '_cfuvid=fxbdo1oo74jNJpla9twVEIQpwuGyP1N7_tprrRX3qk0-1796539720.4869092-1.0.1.1-CKIDbwx7CAQomKo5wRqe0wnJCdjRzPcFFLLsb3o.CuI; token=eyJhbGciOiJSUzUxMiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTcxNDUyMTEsImlhdCI6MTc5NjU0MDQxMSwicmF5IjoiZDgxOTNjM2FmMGEyYWY4NmVjYjQzODUwMDRmM2Y4NjQiLCJzdWIiOjQwNzc3MDksInhzcmYiOiJhNjg1M2RmNC01YzFmLTQ2YzctOGE5NC1iN2I1NzY0MjQ5ZDAifQ.srjJRqd9ElLAnsw7i8lR_LR9u3uevSIV7GGssKRkwKxuZb5MNMlM_dTA3_y8gNWO3vYaVp7pXkJXaPr2DFvfLesYOCGAdh8G_3QBSciJHOxRiHMgEqvUKMgz9kTkkB-z0Chb2fZ3hhGQ8OUkQCqvpHguALDbzHoAej3KCu0nw-H-R79H1ELLaAQQaL0bzc-SrNAJhCL60_s89lofwM2LqHuTlKfILqNeYa1tw3RIL5mBBBQjGWjpZ5IFQaTeKPgdCPf-a4DltPaB-4Z_8veQT194FNu0yNRg4kSdWAMabkdA7jeFPRR_cpUPMqRxz3Qkw9x6rmhQIbEs6xnpxgtj_A; XSRF-TOKEN=a6853df4-5c1f-46c7-8a94-b7b5764249d0; cf_clearance=CgdQlzKGg3KysE93iWe1Y7KXkd4fJ_sSLNs3HIqHkzG7kP_Xv6FZ7jp8eDowZWvHCrGo0tPwOSpwNYItQhjUwxF0I-WDl-vMgOHFK7oDjEOCly6FheRUNOjiV0BZyAigsyC8RmxJ2MRCKoiVetfCs7DrdanUuqwKy1vQUcx4xbksNgtF5kdGBAxeTPyk7GXVJooIibiLqODYICt2Taz_e9gk9y2YmAGtExzQtpb8FsHjEZLyAL2Yag8nnkI9UOqJsJZTk0txKScISM0LUoyUIYM9_SPVFk_R6feY0nrFRUbQMgGpdQjfGRSTbbKQqg4Iyx9hMpzSeN1NkOWWTbhbQWltmxkyTYRh9qzSb_3s60tGUdGTAJKxCUR1L1uzb26KPCQq_x-yU2JmMVLXocgSBMUYqYuGOeU_QMTIYFMByc5gvtoUP7gcTpXzlwiZbQxR_z4OnFLaM0bGqvvO1gYno9alM69g6cMkqFqtf0H-0ogOGKjZwNJz85RroGrwjZT4YWku2iYwSfz2TTgLF2pAjnkAAeHFggP3hc6V1Ixgke7xbrmlh2_ze8slYwiHGockhxghd3KDre0rKLDptnShESu5An2OicnS4wdAuu9u; __cf_bm=XPG2BtT7o06BGw_aiHStHXgsElbhdhBIUjahoWqZpk4-1796540472.8296154-1.0.1.1-fvKGKTqAz.oZDnFI8frn1Y8Fxdj9aQssM_GLt9mYnJDiIKqm9GQQpU3bx1rVVV6YWDMc5gFMRD6qh1UhvLwmi3AMqKHHJfEeedBvc3J.V9afGbH.MQxa8ODO16Krl5O7',
                "x-xsrf-token": "a6853df4-5c1f-46c7-8a94-b7b5764249d0"
            },
            responseType: "json"
        }
    }

    const response = await worker(config) as { cancel: { sms: string[] } }
    console.log(response);

}