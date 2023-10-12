import { User } from "src/entities/user.entity";

export interface ISignUpUser {
	email: string;
	password: string;
	firstName: string;
	lastName: string;
}

export interface IRequest extends Request {
	user: any; // should be User but get problems with where queries
}