import { useEffect, useMemo, useReducer } from 'react';
import { TodoStats } from './components/TodoStats';
import { TodoInput } from './components/TodoInput';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Panel } from '@/components/Panel';
import { TaskItem } from './components/TaskItem';
import { createTask } from '@/models/Task';
import { TaskStatus } from '@/constants/task';
import { useTheme } from '@/contexts/useTheme';

const TASKS_STORAGE_KEY = 'todo.tasks';

const AVAILABLE_TASK_STATUSES = [
  { label: 'All', value: TaskStatus.ALL },
  { label: 'Active', value: TaskStatus.ACTIVE },
  { label: 'Done', value: TaskStatus.DONE },
];

const initialState = {
  inputTask: '',
  selectedStatus: TaskStatus.ALL,
  tasks: [],
};

function getInitialState() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(TASKS_STORAGE_KEY));

    if (Array.isArray(storedTasks)) {
      return {
        ...initialState,
        tasks: storedTasks.filter(
          (task) =>
            typeof task?.id === 'string' &&
            typeof task?.label === 'string' &&
            typeof task?.isCompleted === 'boolean',
        ),
      };
    }
  } catch {
    // Ignore malformed or inaccessible storage and start with an empty list.
  }

  return initialState;
}

function todoReducer(state, action) {
  switch (action.type) {
    case 'inputChanged':
      return { ...state, inputTask: action.value };
    case 'statusSelected':
      return { ...state, selectedStatus: action.value };
    case 'taskAdded':
      return {
        ...state,
        inputTask: '',
        tasks: [...state.tasks, action.task],
      };
    case 'taskToggled':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskId
            ? { ...task, isCompleted: !task.isCompleted }
            : task,
        ),
      };
    case 'taskRenamed':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskId ? { ...task, label: action.label } : task,
        ),
      };
    case 'taskDeleted':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.taskId),
      };
    default:
      return state;
  }
}

function groupTasksByStatus(tasks) {
  return tasks.reduce(
    (groups, task) => {
      groups[TaskStatus.ALL].push(task);
      groups[task.isCompleted ? TaskStatus.DONE : TaskStatus.ACTIVE].push(task);
      return groups;
    },
    {
      [TaskStatus.ALL]: [],
      [TaskStatus.ACTIVE]: [],
      [TaskStatus.DONE]: [],
    },
  );
}

export function TodoPage() {
  const { theme, toggleTheme } = useTheme();
  const [state, dispatch] = useReducer(todoReducer, undefined, getInitialState);
  const tasksByStatus = useMemo(
    () => groupTasksByStatus(state.tasks),
    [state.tasks],
  );

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(state.tasks));
    } catch {
      // Keep the app usable if localStorage is unavailable or full.
    }
  }, [state.tasks]);

  const handleAddTask = () => {
    const label = state.inputTask.trim();

    if (label) {
      dispatch({ type: 'taskAdded', task: createTask(label) });
    }
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <main className="bg-bg-primary mx-auto mt-[10vh] w-150 rounded-3xl">
      <header className="flex items-center justify-between p-4.5">
        <h2 className="text-2xl font-semibold">Todolist</h2>
        {/* <button
          type="button"
          className="cursor-pointer rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? 'Dark' : 'Light'} mode
        </button> */}
      </header>
      <TodoStats
        task={tasksByStatus[TaskStatus.ALL].length}
        active={tasksByStatus[TaskStatus.ACTIVE].length}
        done={tasksByStatus[TaskStatus.DONE].length}
      />
      <TodoInput
        value={state.inputTask}
        disabledAdd={!state.inputTask.trim()}
        onChange={(event) =>
          dispatch({ type: 'inputChanged', value: event.currentTarget.value })
        }
        onAdd={handleAddTask}
        onKeyDown={handleInputKeyDown}
      />
      <div className="px-2 pb-2">
        <Panel
          header={
            <SegmentedControl
              segments={AVAILABLE_TASK_STATUSES}
              selectedSegment={state.selectedStatus}
              onSelectSegment={(segment) =>
                dispatch({ type: 'statusSelected', value: segment.value })
              }
            />
          }
          body={
            <ul className="flex flex-col gap-2.5">
              {tasksByStatus[state.selectedStatus].map((task) => (
                <TaskItem
                  key={task.id}
                  checked={task.isCompleted}
                  label={task.label}
                  onCheck={() =>
                    dispatch({ type: 'taskToggled', taskId: task.id })
                  }
                  onBlurInput={(event) =>
                    dispatch({
                      type: 'taskRenamed',
                      taskId: task.id,
                      label: event.currentTarget.value,
                    })
                  }
                  onClickDelete={() =>
                    dispatch({ type: 'taskDeleted', taskId: task.id })
                  }
                />
              ))}
            </ul>
          }
        />
      </div>
    </main>
  );
}
