import { Blinds, CalendarCheck, CalendarRange, KeyRound, Printer, UserRoundPen } from "lucide-react";

export const accountNav = [
  { icon: UserRoundPen, title: "Edit Profile", to: "/user/editProfile" },
  { icon: KeyRound, title: "Change Password", to: "/user/changePassword" },
  { icon: CalendarCheck, title: "Semester Membership", to: "/user/membership/semester", group: "Forms" },
  { icon: CalendarRange, title: "Annual Membership", to: "/user/membership/annual", group: "Forms" },
  { icon: Printer, title: "Print iCard", to: "/user/printCard" },
  { icon: Blinds, title: "Slot Change", to: "/user/slotChange" },
];
