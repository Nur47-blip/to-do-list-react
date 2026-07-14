import { StatWidget } from '@/components/StatWidget';
import { Icon } from '@/components/icons';

export function TodoStats({ task = 0, active = 0, done = 0 }) {
  return (
    <div className="mb-2.5 flex gap-1.5 px-4.5 py-0">
      <StatWidget label="Task" value={task} variant="lead" Icon={Icon.ClipboardList} />
      <StatWidget label="Active" value={active} variant="info" Icon={Icon.LayoutList} />
      <StatWidget label="Done" value={done} variant="success" Icon={Icon.SquareCheck} />
    </div>
  );
}
