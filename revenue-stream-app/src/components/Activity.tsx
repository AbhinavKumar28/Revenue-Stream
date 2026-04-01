import { useState } from "react";
import "./App.css";

function Activity() {
  const [activity, setActivity] = useState<string[]>([]);

  return (
    <>
      <div>
        <h3>Activity Feed</h3>
        <div>
          <button>Signups</button>
          <button>Orders</button>
          <button>Views</button>
          <button>Errors</button>
        </div>
        {/* <div>{activity.map((active:string) => )}</div> */}
        <ActivityFeed />
      </div>
    </>
  );
}

export default Activity;
