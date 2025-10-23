
export interface IUser {

}

export interface IAuthSlice {
    signedIn: boolean;
    user: IUser | null;
}