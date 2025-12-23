
import { createClient } from "@/app/_lib/supabase-server";
import ScheduleClient from "./schedule-client";

export default async function SchedulePage() {
  const supabase = await createClient();
  const { data: events } = await supabase
    .from("event_schedules")
    .select("*")
    .order("start_time", { ascending: true });

  return <ScheduleClient initialEvents={events || []} />;
}
