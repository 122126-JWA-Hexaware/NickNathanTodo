
/*---------- Models for users------------*/
//user model
export interface LoginResponse {
    token: string;
    userName: string;
}
//new user creation model
export interface NewUser {
    userName: string;
    password: string;
}

/*---------- Models for to-dos ---------------*/
//to-do model
export interface ToDo {
    id: number;
    userName: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}
//New to-do creation model
export interface NewToDo {
    userName: string;
    title: string;
    description: string;
} 
/*------------ Models for sub-tasks ------------*/
//sub-task model
export interface SubTask {
    id: number;
    userName: string;
    toDoId: number;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}

//New sub-task creation model
export interface NewSubTask {
    userName: string;
    toDoId: number;
    title: string;
    description: string;
}

