"use client";

import { useState } from "react";

import {
  UserRound,
  CheckCircle2,
} from "lucide-react";

const initialProfile = {
  name: "Demo Patient",
  age: "30",
  language: "English",
  consultation: "clinic",
};

export default function PatientProfilePage() {
  const [profile, setProfile] =
    useState(initialProfile);

  const [savedProfile, setSavedProfile] =
    useState(initialProfile);

  const [saved, setSaved] = useState(false);

  const fieldClass =
    "h-12 w-full rounded-lg border border-line bg-surface px-4 text-sm outline-none focus:border-primary";

  function updateField(
    field: keyof typeof initialProfile,
    value: string
  ) {
    setSaved(false);

    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSave(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSavedProfile({ ...profile });
    setSaved(true);
  }

  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark sm:text-4xl">
        My profile
      </h1>

      <p className="mt-3 text-sm text-muted">
        Manage your sample profile preferences.
      </p>

      <div className="mt-8 grid items-start gap-7 xl:grid-cols-[300px_1fr]">
        <aside className="rounded-2xl border border-line bg-white p-8 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sage-light text-primary">
            <UserRound
              size={45}
              strokeWidth={1.3}
            />
          </div>

          <h2 className="mt-5 break-words font-heading text-xl text-primary-dark">
            {savedProfile.name}
          </h2>

          <p className="mt-2 text-xs text-muted">
            Demonstration profile
          </p>
        </aside>

        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-line bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl text-primary-dark">
            Personal preferences
          </h2>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-semibold">
                Sample name
              </span>

              <input
                required
                minLength={2}
                maxLength={80}
                value={profile.name}
                onChange={(event) =>
                  updateField(
                    "name",
                    event.target.value
                  )
                }
                className={fieldClass}
              />
            </label>

            <label className="space-y-2">
              <span className="text-xs font-semibold">
                Sample age
              </span>

              <input
                type="number"
                min={1}
                max={120}
                required
                value={profile.age}
                onChange={(event) =>
                  updateField(
                    "age",
                    event.target.value
                  )
                }
                className={fieldClass}
              />
            </label>

            <label className="space-y-2">
              <span className="text-xs font-semibold">
                Preferred language
              </span>

              <select
                value={profile.language}
                onChange={(event) =>
                  updateField(
                    "language",
                    event.target.value
                  )
                }
                className={fieldClass}
              >
                <option>English</option>
                <option>Hindi</option>
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-xs font-semibold">
                Preferred consultation
              </span>

              <select
                value={profile.consultation}
                onChange={(event) =>
                  updateField(
                    "consultation",
                    event.target.value
                  )
                }
                className={fieldClass}
              >
                <option value="clinic">
                  In-clinic consultation
                </option>

                <option value="online">
                  Online consultation
                </option>
              </select>
            </label>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
            <button
              type="submit"
              className="rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => {
                setProfile({ ...savedProfile });
                setSaved(false);
              }}
              className="rounded-lg border border-line px-6 py-3.5 text-sm text-primary"
            >
              Reset
            </button>
          </div>

          {saved && (
            <p
              role="status"
              className="mt-5 flex items-center gap-2 text-sm text-primary"
            >
              <CheckCircle2 size={18} />

              Sample profile updated.
            </p>
          )}

          <p className="mt-6 text-xs leading-relaxed text-muted">
            Changes are limited to this page session.
            No personal information is transmitted
            or permanently stored.
          </p>
        </form>
      </div>
    </div>
  );
}