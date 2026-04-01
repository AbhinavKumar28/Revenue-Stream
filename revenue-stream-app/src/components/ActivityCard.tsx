import { useState } from "react";
import "./App.css";
import type { JSX } from "react";
function ActivityCard(): JSX.Element {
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

export default ActivityCard;
