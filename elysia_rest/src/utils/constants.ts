export type Status = "Success" | "Failed"

export type MsgRespose = {
    msg: string;
    status: Status
}

export type ConstantsProps = {
    status: {
        success: Status,
        failed: Status
    }
}
export const CONSTANTS: ConstantsProps = {
    status: {
        success: "Success",
        failed: "Failed"
    }
}
