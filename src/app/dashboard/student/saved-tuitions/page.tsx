"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/EmptyState";
import {
  TuitionCard,
  type LegacyTuitionCardData,
} from "@/components/tuition/TuitionCard";
import { Button } from "@/components/ui/Button";

type SavedTuition = {
  id: string;
  tuition: LegacyTuitionCardData;
};

const initialSavedTuitions: SavedTuition[] = [
  {
    id: "saved-math",
    tuition: {
      title: "HSC Mathematics · 2 days/week",
      tutor: "Nusrat Jahan",
      subject: "Mathematics",
      location: "Dhanmondi, Dhaka",
      rate: "৳8,000 / month",
      initials: "NJ",
    },
  },
  {
    id: "saved-english",
    tuition: {
      title: "English writing · Class 6–8",
      tutor: "Samira Noor",
      subject: "English",
      location: "Online",
      rate: "৳5,000 / month",
      initials: "SN",
    },
  },
  {
    id: "saved-physics",
    tuition: {
      title: "Class 9 Physics · Exam preparation",
      tutor: "Ahsan Karim",
      subject: "Physics",
      location: "Uttara, Dhaka",
      rate: "৳7,000 / month",
      initials: "AK",
    },
  },
];

export default function SavedTuitionsPage() {
  const [savedTuitions, setSavedTuitions] = useState(initialSavedTuitions);

  const removeSavedTuition = (savedTuition: SavedTuition) => {
    setSavedTuitions((current) =>
      current.filter((item) => item.id !== savedTuition.id),
    );
    toast.success("Removed from saved tuitions", {
      description: savedTuition.tuition.title,
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold">Saved tuitions</h1>
      <p className="muted mt-2">
        Revisit the tuition opportunities you bookmarked.
      </p>

      {savedTuitions.length > 0 ? (
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {savedTuitions.map((savedTuition) => (
            <TuitionCard
              key={savedTuition.id}
              tuition={savedTuition.tuition}
              onRemoveSaved={() => removeSavedTuition(savedTuition)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState
            title="No saved tuitions"
            description="Browse tuition listings and bookmark opportunities you would like to revisit."
            action={
              <Button
                render={<Link href="/tuitions" />}
                nativeButton={false}
                className="h-10 rounded-full px-5"
              >
                Browse tuitions
              </Button>
            }
          />
        </div>
      )}
    </>
  );
}
