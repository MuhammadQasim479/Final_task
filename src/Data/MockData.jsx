import { GraduationCap, MessageSquare, Stethoscope, User, Users } from "lucide-react";


export const filters = [
  { id: "all", label: "All", icon: MessageSquare },
  { id: "therapist", label: "Therapist", icon: Stethoscope },
  { id: "partner", label: "Partner", icon: User },
  { id: "groups", label: "Groups", icon: Users },
  { id: "mentor", label: "Mentor", icon: GraduationCap },
];

export const messages = [
  {
    id: 1,
    name: "Dr. Sarah Wilson",
    role: "Licensed Therapist",
    tagColor: "bg-teal-100 text-teal-700",
    message:
      "How did your morning routine go today? Remember to practice the breathing exercises we discussed.",
    unread: 1,
    type: "therapist",
  },
  {
    id: 2,
    name: "Recovery Support Group",
    role: "Peer Support Community",
    tagColor: "bg-orange-100 text-orange-700",
    message: "Jordan: Thanks everyone for the encouragement yesterday...",
    unread: 1,
    type: "groups",
  },
  {
    id: 3,
    name: "Alex Martinez",
    role: "Accountability Partner",
    tagColor: "bg-green-100 text-green-700",
    message:
      "Great job on completing your daily check‑in! Keep up the momentum.",
    unread: 1,
    type: "partner",
  },
  {
    id: 4,
    name: "Recovery Mentor Mike",
    role: "Digital Wellness Coach",
    tagColor: "bg-gray-100 text-gray-600",
    message: "I noticed you missed your evening reflection. Everything okay?",
    unread: 0,
    type: "mentor",
  },
];

