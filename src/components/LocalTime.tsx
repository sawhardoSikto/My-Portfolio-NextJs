"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
});

export default function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    function refresh() {
      setTime(clock.format(new Date()));
    }
    refresh();
    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, []);

  return <span>{time || "UTC+6"}</span>;
}
