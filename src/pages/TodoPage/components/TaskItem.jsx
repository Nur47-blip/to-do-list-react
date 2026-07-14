import { useState } from 'react';
import { Checkbox } from '@/components/Checkbox';
import { Input } from '@/components/Input';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/icons';

/**
 * @param {Object} props
 * @param {boolean} [props.checked]
 * @param {string} [props.label]
 * @param {React.ChangeEventHandler<HTMLInputElement>} [props.onCheck]
 * @param {React.FocusEventHandler<HTMLInputElement>} [props.onBlurInput]
 * @param {() => void} [props.onClickDelete]
 */
export function TaskItem({
  checked = false,
  label = '',
  onCheck,
  onBlurInput,
  onClickDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingValue, setEditingValue] = useState('');

  const handleInputBlur = (event) => {
    setIsEditing(false);
    onBlurInput?.(event);
  };

  const handleEditClick = () => {
    setEditingValue(label);
    setIsEditing(true);
  };

  return (
    <li className="group flex h-14.5 items-center gap-3 rounded-md border border-solid border-neutral-100 px-4.5 py-0">
      <Checkbox checked={checked} onChange={onCheck} />

      {isEditing ? (
        <Input
          value={editingValue}
          onChange={(event) => setEditingValue(event.currentTarget.value)}
          onBlur={handleInputBlur}
          autoFocus
        />
      ) : (
        <span className={cn('flex-1 leading-[1.1875] font-medium', checked && 'line-through')}>
          {label}
        </span>
      )}

      <div className="flex gap-3 opacity-0 group-hover:opacity-100">
        <button type="button" className="size-4 cursor-pointer border-none bg-none" onClick={handleEditClick} aria-label="Edit task">
          <Icon.SquarePen />
        </button>
        <button type="button" className="size-4 cursor-pointer border-none bg-none" onClick={onClickDelete} aria-label="Delete task">
          <Icon.Trash />
        </button>
      </div>
    </li>
  );
}
