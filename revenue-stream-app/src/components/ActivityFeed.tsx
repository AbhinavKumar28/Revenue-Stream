import { useState } from "react";
import "./App.css";
import type { JSX } from "react";
function ActivityFeed(): JSX.Element {
  const [activity, setActivity] = useState<string[]>([]);

  return (
    <>
      <div>
        <div>
          {activity.map((active: string) => (
            <ActivityCard data={active} />
          ))}
        </div>
      </div>
    </>
  );
}

export default ActivityFeed;
