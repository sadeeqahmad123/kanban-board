import { createContext, useContext, useEffect, useReducer } from "react";

const KanbanContext = createContext(null);

const initialState = {

    boards: [
        {
            id: "board-1",
            name: "My First Board",
            tasks: [
                {
                    id: "task-1" ,
                    title: "Learn React" ,
                    description: "Practice React concepts" ,
                    priority: "high" ,
                    dueDate: "" ,
                    status: "todo"
                },
                {
                    id: "task-2" ,
                    title: "Build a project" ,
                    description: "Create a Kanban board" ,
                    priority: "medium" ,
                    dueDate: "" ,
                    status: "inprogress"
                },
                {
                    id: "task-3" ,
                    title: "Complete the project" ,
                    description: "Finish the remaining features" ,
                    priority: "low" ,
                    dueDate: "" ,
                    status: "completed"
                }
            ]

        }

    ],

    activeBoardId: "board-1"

};

const getInitialState = () => {
    const savedState = localStorage.getItem("kanbanBoards");

    if(savedState){

        try{
            return JSON.parse(savedState);
        } catch{
            return initialState;
        }

    }

    return initialState;

};


const kanbanReducer = (state, action) => {
    switch (action.type) {

        case "ADD_BOARD":
            return {
                ...state,
                boards: [...state.boards, action.payload],
                activeBoardId: action.payload.id
            };

        case "DELETE_BOARD": {
            const updatedBoards = state.boards.filter(
                (board) => board.id !== action.payload
            );

            return {
                ...state,
                boards: updatedBoards,
                activeBoardId:
                    state.activeBoardId === action.payload
                        ? updatedBoards[0]?.id || null
                        : state.activeBoardId
            };
        }

        case "SET_ACTIVE_BOARD":
            return {
                ...state,
                activeBoardId: action.payload
            };

        case "ADD_TASK":
            return {
                ...state,
                boards: state.boards.map((board) =>
                    board.id === state.activeBoardId
                        ? {
                            ...board,
                            tasks: [...board.tasks, action.payload]
                        }
                        : board
                )
            };

        case "EDIT_TASK":
            return {
                ...state,
                boards: state.boards.map((board) =>
                    board.id === state.activeBoardId
                        ? {
                            ...board,
                            tasks: board.tasks.map((task) =>
                                task.id === action.payload.id
                                    ? action.payload
                                    : task
                            )
                        }
                        : board
                )
            };

        case "DELETE_TASK":
            return {
                ...state,
                boards: state.boards.map((board) =>
                    board.id === state.activeBoardId
                        ? {
                            ...board,
                            tasks: board.tasks.filter(
                                (task) => task.id !== action.payload
                            )
                        }
                        : board
                )
            };

        case "MOVE_TASK":
            return {
                ...state,
                boards: state.boards.map((board) =>
                    board.id === state.activeBoardId
                        ? {
                            ...board,
                            tasks: board.tasks.map((task) =>
                                task.id === action.payload.taskId
                                    ? {
                                        ...task,
                                        status: action.payload.status
                                    }
                                    : task
                            )
                        }
                        : board
                )
            };

        default:
            return state;
    }
};


export const KanbanProvider = ({ children }) => {
    const [state, dispatch] = useReducer(kanbanReducer, undefined, getInitialState);

    useEffect(() => {

        localStorage.setItem("kanbanBoards" , JSON.stringify(state));

    }, [state]);

    const activeBoard = state.boards.find((board) => board.id === state.activeBoardId);

    return (
        <KanbanContext.Provider 
            value={{
                boards: state.boards ,
                activeBoard,
                activeBoardId: state.activeBoardId,
                dispatch
        }}>
            {children}
        </KanbanContext.Provider>
    );
};

export const useKanban = () => useContext(KanbanContext);