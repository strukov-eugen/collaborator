export type User = {
    _id: string;
    name: string;
    email: string;
    age: number | null;
};

export type CurrentUser = {
    _id: string;
    name: string;
    email: string;
    age: number | null;
    chatIds: string[];
};

export type Category = {
    hasChildren: any;
    id: number;
    name: string;
};

export type City = {
    id: number;
    name: string;
};
