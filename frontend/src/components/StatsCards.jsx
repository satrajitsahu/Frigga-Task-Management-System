
import { ListTodo, Clock, Activity, CheckCircle2 } from "lucide-react";

function StatsCards({ stats }) {
  const cards = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      color: "blue",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "orange",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: Activity,
      color: "purple",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="stat-card" key={card.label}>
            <div className={`stat-icon ${card.color}`}>
              <Icon size={22} />
            </div>

            <div>
              <p>{card.label}</p>
              <h2>{card.value}</h2>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default StatsCards;
