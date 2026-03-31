import { Task } from "./tasks";

export interface User {
    id: number;
    name: string;
    email: string;
    tasks?: Task[];          // relación uno a muchos
}