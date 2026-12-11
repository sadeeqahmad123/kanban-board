
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { useState } from 'react';
import { useKanban } from '../context/KanbanContext' 

  const columns = [
    {id: "todo" ,
      title: "To Do"
    },
    {id: "inprogress" ,
      title: "In Progress"
    },
    {id: "completed" ,
      title: "Completed"
    }
  ];

const KanbanBoard = () => {

  const { boards , activeBoard , activeBoardId, dispatch } = useKanban();

  const [boardName, setBoardName] = useState("");
  const [showBoardInput, setShowBoardInput] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleCreateBoard = (e) => {
    e.preventDefault();

    if(!boardName.trim()){
      return;
    }

    const newBoard = {
      id: crypto.randomUUID() ,
      name: boardName.trim() ,
      tasks: []
    };

    dispatch({type: "ADD_BOARD" , payload: newBoard});

    setBoardName("");
    setShowBoardInput(false);

  };

  const handleDeleteBoard = () => {

    if(!activeBoard) return;

    const confirmed = window.confirm("Are you sure you want to delete this board?");

    if(!confirmed) return;

    dispatch({type: "DELETE_BOARD" , payload: activeBoardId});

  };

  const handleSaveTask = (taskData) => {

    if(editingTask) {

      dispatch({

        type: "EDIT_TASK" ,
        payload: {
          ...editingTask,
          ...taskData

        }
      });

      setEditingTask(null);

    } else {

      dispatch({

        type: "ADD_TASK" ,
        payload: {
          ...taskData ,
          id: crypto.randomUUID() ,
          status: "todo"
        }

      });

    }

    setShowTaskForm(false);

  };

  const handleEditTask = (task) => {

    setEditingTask(task);
    setShowTaskForm(true);

  };

  const handleDeleteTask = (taskId) => {

    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if(!confirmed) return;

    dispatch({

      type: "DELETE_TASK" , 
      payload: taskId

    })

  };

  const handleDragStart = (e, task) => {
    e.dataTransfer.setData("taskId" , task.id)
  };

  const handleDragOver = (e) => {
    e.preventDefault()
  };

  const handleDrop = (e , status) => {
    e.preventDefault();

    const taskId = e.dataTransfer.getData("taskId");

    if(!taskId) return;

    dispatch({

      type: "MOVE_TASK" ,
      payload: {
        taskId,
        status
      }

    });

  };

  const closeTaskForm = () => {

      setShowTaskForm(false);
      setEditingTask(null);

    };

  return (
    <div className='kanban-app'>

      <aside className="kanban-sidebar">

        <h2>My Boards</h2>

        <div className="board-list">

          {boards.map((board) => (

            <button
              key={board.id}
              className={activeBoardId === board.id ? "active-board" : ""}
              onClick={() => dispatch({type: "SET_ACTIVE_BOARD" , payload: board.id})}
              >
                {board.name}
              </button>

          ))}

        </div>

        {showBoardInput ? (

          <form onSubmit={handleCreateBoard}>

            <input 
              type="text"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
              placeholder='Board Name'
               />

            <button type='submit'>Create</button>

            <button 
              type='button'
              onClick={() => {
                setShowBoardInput(false);
                setBoardName("");
              }}
               >
                Cancel
            </button>

          </form>

        ) : (

          <button
            onClick={() => setShowBoardInput(true)}
          >
            + New Board
          </button>
        )}

      </aside>

      <main className="kanban-main">

        {activeBoard ? (

          <>

            <header className="board-header">

                <div>
                    <h1>{activeBoard.name}</h1>
                    <p>{activeBoard.tasks.length} tasks</p>
                </div>

                <div>

                  <button
                    onClick={() => {
                      setEditingTask(null);
                      setShowTaskForm(true);
                    }}
                  >
                    + Add Task
                  </button>

                  <button onClick={handleDeleteBoard}>Delete Board</button>

                </div>

            </header>

            <div className='kanban-columns'>
              
              {columns.map((column) => {

                const columnTasks = activeBoard.tasks.filter((task) => task.status === column.id);

                return (

                  <section
                    key={column.id}
                    className='kanban-column'
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, column.id)}
                  >

                    <h2>
                      {column.title} (
                      {columnTasks.length})
                    </h2>

                    <div className='column-tasks'>

                      {columnTasks.map((task) => (
                        <TaskCard
                          key = {task.id}
                          task = {task}
                          onEdit = {handleEditTask}
                          onDelete = {handleDeleteTask}
                          onDragStart = {handleDragStart}
                         />
                      ))}

                    </div>

                  </section>
                )
              })}

            </div>

          </>

        ) : (
          <div className='empty-board'>
            
            <h2>No board selected</h2>

            <p>Create a board to get started.</p>

          </div>
        ) }

      </main>

      {showTaskForm && (

        <div className="modal-overlay">

          <div className="task-modal">

            <TaskForm
                initialTask={editingTask}
                onSave = {handleSaveTask}
                onCancel = {closeTaskForm} 
            />

          </div>

        </div>

      )}
      
    </div>
  )
}

export default KanbanBoard
