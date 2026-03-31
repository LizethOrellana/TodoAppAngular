import { Task } from "./tasks";

export interface Project {
    id: number;
    name: string;
    tasks?: Task[];          // relación uno a muchos
}