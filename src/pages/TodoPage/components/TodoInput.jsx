import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';

export function TodoInput({
  value = '',
  disabledAdd = false,
  onChange,
  onKeyDown,
  onAdd,
}) {
  return (
    <div className="mb-2.5 px-4.5 py-2">
      <div className="flex items-center gap-3">
        <span><Icon.PenLine /></span>
        <Input type="text" value={value} placeholder="Add a new task..." onChange={onChange} onKeyDown={onKeyDown} />
        <Button disabled={disabledAdd} onClick={onAdd}><Icon.Plus /> Add</Button>
      </div>
    </div>
  );
}
