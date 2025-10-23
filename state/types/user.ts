
export type TStatus = 'pending' | 'success' | 'failed';
export type TIdType = 'NIN' | 'driver-license' | 'passwport';
export type TStage = 'select-id' | 'id-verification' | 'bvn-verfification' | 'face-scan';
export type TPinResetStage = 'otp' | 'reset-pin' | 'success';
export type TPasswordResetStage = 'otp' | 'reset-password' | 'success';

export interface IUser {

}

export interface IStage {
    value: number,
    active: boolean,
    done: boolean,
    label: TStage
}

export interface IUserSlice {
    auth: {
        user: null | IUser,
        signedIn: boolean,
    },
    kyc: {
        status: TStatus | null,
        idType: null | TIdType,
        nin: string,
        idSlip: string,
        bvn: string,
        faceScanStatus: null | TStatus,
        stages: IStage[],
        stage: TStage,
    },
    settings: {
        pinResetStage: TPinResetStage
        passwordResetStage: TPasswordResetStage
    },
    profile: {
        editingEmail: boolean,
        editingPhone: boolean,
    },
    notifications: {}
}