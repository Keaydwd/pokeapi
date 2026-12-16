import { STATS } from '../data/labels.js';

const MAX_STAT = 255;

function StatList({ stats }) {
  return (
    <dl className="stats">
      {stats.map((stat) => (
        <div key={stat.name} className="stats__row">
          <dt>{STATS[stat.name] ?? stat.name}</dt>
          <dd>
            <span className="stats__value">{stat.value}</span>
            <span className="stats__track" aria-hidden="true">
              <span style={{ width: `${(stat.value / MAX_STAT) * 100}%` }} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default StatList;
