import {
  BadgeCheck,
  BookOpenCheck,
  LibraryBig,
  Star,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { CountUp } from "@/components/shared/CountUp";
import { Marquee } from "@/components/shared/Marquee";
import { SectionHeading } from "@/components/shared/SectionHeading";

type Testimonial = {
  _id: string;
  name: string;
  role: "Student" | "Parent";
  location: string;
  quote: string;
  rating: 5;
  avatarImage: string;
};

type Stat = {
  label: string;
  value: number;
  suffix: string;
  Icon: LucideIcon;
};

const stats: Stat[] = [
  { label: "Verified Tutors", value: 500, suffix: "+", Icon: BadgeCheck },
  { label: "Happy Students", value: 1200, suffix: "+", Icon: UsersRound },
  { label: "Active Tuitions", value: 250, suffix: "+", Icon: BookOpenCheck },
  { label: "Subjects", value: 8, suffix: "", Icon: LibraryBig },
];

const testimonials: Testimonial[] = [
  {
    _id: "test-001",
    name: "Ayesha Rahman",
    role: "Student",
    location: "Dhanmondi, Dhaka",
    quote:
      "My tutor made physics feel manageable for the first time. The lessons were organised around my weak areas, and I went into my HSC exams feeling prepared.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-002",
    name: "Mahin Chowdhury",
    role: "Student",
    location: "Nasirabad, Chattogram",
    quote:
      "I found a programming mentor who explains concepts patiently and gives useful feedback on my code. I now have projects I am proud to show.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-003",
    name: "Jannatul Ferdous",
    role: "Student",
    location: "Rajshahi",
    quote:
      "The IELTS sessions were flexible around university and the writing feedback was very specific. I could clearly see what to improve each week.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-004",
    name: "Nabila Sultana",
    role: "Parent",
    location: "Uttara, Dhaka",
    quote:
      "We needed a kind tutor who could help our daughter regain confidence in English. The match has been excellent, and communication is always clear.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-005",
    name: "Sakib Hasan",
    role: "Student",
    location: "Sylhet",
    quote:
      "Finding an admission biology tutor from Sylhet used to be difficult. Online sessions gave me access to a great teacher and a consistent study routine.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-006",
    name: "Farzana Akter",
    role: "Parent",
    location: "Khulna",
    quote:
      "The platform made it easy to compare tutors and choose someone nearby. Our son now looks forward to his biology lessons and keeps up with schoolwork.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&q=80",
  },
];

const firstRow = testimonials.slice(0, 3);
const secondRow = testimonials.slice(3);

function StatCard({ stat }: { stat: Stat }) {
  const { Icon } = stat;

  return (
    <div className="glass flex h-full min-h-32 flex-col justify-between rounded-[1.5rem] border-primary/10 p-4 shadow-md shadow-primary/5 sm:min-h-36 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
          {stat.label}
        </p>
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <CountUp
        to={stat.value}
        suffix={stat.suffix}
        className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
      />
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <blockquote className="glass flex h-[290px] w-[min(82vw,370px)] shrink-0 flex-col rounded-[1.65rem] border-primary/10 p-5 shadow-lg shadow-primary/5 sm:p-6">
      <div
        className="flex gap-1 text-accent-foreground"
        role="img"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }, (_, index) => (
          <Star
            key={index}
            className="size-4 fill-accent text-accent"
            aria-hidden="true"
          />
        ))}
      </div>
      <p className="mt-4 line-clamp-4 text-sm leading-6 text-foreground sm:text-[15px]">
        “{testimonial.quote}”
      </p>
      <footer className="mt-auto flex items-center gap-3 border-t border-border/70 pt-4">
        <Avatar size="lg">
          <AvatarImage src={testimonial.avatarImage} alt="" />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">
            {testimonial.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {testimonial.location}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-border bg-muted/70 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
          {testimonial.role}
        </span>
      </footer>
    </blockquote>
  );
}

export function Testimonials() {
  return (
    <section className="section-space overflow-hidden">
      <div className="page-wrap">
        <SectionHeading
          eyebrow="Real stories, real progress"
          title="Learning feels better together."
          description="Students and families share how the right tutor can make all the difference."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-5">
        <Marquee duration={38}>
          {firstRow.map((testimonial) => (
            <TestimonialCard
              key={testimonial._id}
              testimonial={testimonial}
            />
          ))}
        </Marquee>
        <Marquee duration={42} reverse>
          {secondRow.map((testimonial) => (
            <TestimonialCard
              key={testimonial._id}
              testimonial={testimonial}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
