type TimelineItem = {
  date: string;
  title: string;
  description: string;
};

type VerticalTimelineProps = {
  items: TimelineItem[];
  className?: string;
};

export function VerticalTimeline({ items, className = "" }: VerticalTimelineProps) {
  return (
    <ol
      className={`relative space-y-8 before:absolute before:-ms-px before:h-full before:w-0.5 before:rounded-full before:bg-neutral-200 dark:before:bg-neutral-700 ${className}`}
    >
      {items.map((item, index) => (
        <li key={index} className="relative -ms-1.5 flex items-start gap-4">
          <span className="size-3 shrink-0 rounded-full bg-blue-600" />
          <div className="-mt-2">
            <time className="text-xs/none font-medium text-neutral-700 dark:text-neutral-200">{item.date}</time>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{item.title}</h3>
            <p className="mt-0.5 text-sm text-neutral-700 dark:text-neutral-200">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
