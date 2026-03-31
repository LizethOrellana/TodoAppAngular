import { Project } from "./project";
import { User } from "./user";

export interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;          // "Pending", "InProcess", "Done", "Deleted"
    createdAt: Date;
    updatedAt?: Date;

    projectId: number;       // FK obligatoria
    project?: Project;       // navegación opcional

    userId?: number;         // FK opcional
    user?: User;             // navegación opcional
}