import { CalendarDays, Megaphone, Wrench } from "lucide-react";

// Demo data — replace with an API call once the backend is connected.
export const notices = [
  {
    id: 1,
    icon: Wrench,
    tag: "Maintenance",
    heading: "Maintenance Notice",
    details: "The gym area will be closed for maintenance on Saturday. Regular slots resume on Sunday morning.",
    date: "2024-01-15",
  },
  {
    id: 2,
    icon: CalendarDays,
    tag: "Schedule",
    heading: "Revised Evening Slots",
    details: "Evening slots now start at 4:20 PM to accommodate the new Sunset Shapers batch.",
    date: "2024-01-10",
  },
  {
    id: 3,
    icon: Megaphone,
    tag: "Membership",
    heading: "Semester Membership Open",
    details: "Applications for semester membership are open on the portal. Submit the form from My Account → Forms.",
    date: "2024-01-03",
  },
];
