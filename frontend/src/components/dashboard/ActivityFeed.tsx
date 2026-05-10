import { CheckCircle2, Clock, PlayCircle, AlertTriangle } from "lucide-react";

const activities = [
  {
    id: 1,
    type: "success",
    content: "Batch evaluation completed",
    target: "React Fundamentals",
    date: "10m ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  {
    id: 2,
    type: "processing",
    content: "Processing new assignment",
    target: "Python Basics",
    date: "1h ago",
    icon: PlayCircle,
    iconColor: "text-amber-500",
  },
  {
    id: 3,
    type: "warning",
    content: "Low confidence score flagged",
    target: "Alex Rivera",
    date: "3h ago",
    icon: AlertTriangle,
    iconColor: "text-rose-500",
  },
  {
    id: 4,
    type: "default",
    content: "System maintenance scheduled",
    target: "Core API",
    date: "5h ago",
    icon: Clock,
    iconColor: "text-zinc-500",
  },
  {
    id: 5,
    type: "success",
    content: "New grading model deployed",
    target: "v2.4.1",
    date: "1d ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
];

export function ActivityFeed() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg h-full">
      <div className="border-b border-zinc-800/60 px-6 py-5">
        <h3 className="text-sm font-medium text-zinc-100">
          Activity Feed
        </h3>
      </div>
      <div className="p-6">
        <div className="flow-root">
          <ul role="list" className="-mb-8">
            {activities.map((activity, activityIdx) => (
              <li key={activity.id}>
                <div className="relative pb-8">
                  {activityIdx !== activities.length - 1 ? (
                    <span
                      className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-zinc-800"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="relative flex space-x-3">
                    <div>
                      <span className="h-8 w-8 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center ring-8 ring-zinc-900/40">
                        <activity.icon
                          className={`h-4 w-4 ${activity.iconColor}`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                      <div>
                        <p className="text-sm text-zinc-400">
                          {activity.content}{" "}
                          <span className="font-medium text-zinc-200">
                            {activity.target}
                          </span>
                        </p>
                      </div>
                      <div className="whitespace-nowrap text-right text-sm text-zinc-500">
                        <time dateTime={activity.date}>{activity.date}</time>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
