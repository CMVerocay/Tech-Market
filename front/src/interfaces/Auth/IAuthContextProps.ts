import { IUserSession } from "../User/IUserSession";

export interface IAuthContextProps {
    dataUser: IUserSession | null;
    setDataUser: (dataUser: IUserSession | null) => void;
    logout: () => void;
}