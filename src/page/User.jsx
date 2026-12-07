import { useCallback, useEffect, useState } from "react";
import { Camera, Loader2, Save } from "lucide-react";
import profile from "@/assets/profile-icon-design-free-vector-removebg-preview.png";
import { Button } from "@/components/ui/button";
import AccountLayout from "@/shared/AccountLayout";
import Toast from "@/shared/Toast";
import { categories, departments, genders, halls } from "@/data/profileOptions";
import { cn } from "@/lib/utils";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phoneNumber", label: "Mobile", type: "tel", pattern: "[0-9]{10}", title: "10-digit mobile number", autoComplete: "tel" },
  { name: "gender", label: "Gender", options: genders },
  { name: "dateOfBirth", label: "Date of birth", type: "date", autoComplete: "bday" },
  { name: "rollNo", label: "Roll number", type: "text" },
  { name: "category", label: "Category", options: categories },
  { name: "hall", label: "Hall", options: halls },
  { name: "department", label: "Department", options: departments },
  { name: "roomNo", label: "Room number", type: "text" },
  { name: "address", label: "Permanent address", textarea: true, full: true, autoComplete: "street-address" },
];

const Field = ({ name, label, options, textarea, full, ...props }) => (
  <div className={cn(full && "sm:col-span-2 xl:col-span-3")}>
    <label htmlFor={name} className="form-label">
      {label}
    </label>
    {options ? (
      <select id={name} name={name} required defaultValue="" className="form-field">
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    ) : textarea ? (
      <textarea id={name} name={name} rows={3} required className="form-field h-auto resize-none py-2.5" {...props} />
    ) : (
      <input id={name} name={name} required className="form-field" {...props} />
    )}
  </div>
);

const User = () => {
  const [avatar, setAvatar] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  useEffect(() => () => avatar && URL.revokeObjectURL(avatar), [avatar]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    // No backend yet — simulate a request.
    setTimeout(() => {
      setSaving(false);
      setToast("Profile updated successfully.");
    }, 900);
  };

  return (
    <AccountLayout title="Edit Profile" subtitle="Keep your personal information up to date.">
      <form onSubmit={handleSubmit} className="card-surface p-5 sm:p-8">
        <div className="flex flex-col items-center gap-5 border-b pb-6 sm:flex-row">
          <label className="group relative cursor-pointer" aria-label="Change profile picture">
            <img
              src={avatar || profile}
              alt="Profile"
              className="h-24 w-24 rounded-full border-4 border-background bg-muted object-cover shadow-lg ring-2 ring-brand-500/40 transition-all duration-300 group-hover:ring-brand-500 md:h-28 md:w-28"
            />
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Camera className="h-6 w-6" />
            </span>
            <span className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white shadow-md">
              <Camera className="h-4 w-4" />
            </span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="sr-only" />
          </label>
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold">Profile</h2>
            <p className="text-sm text-muted-foreground">Update your photo and personal details.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {fields.map((f) => (
            <Field key={f.name} {...f} />
          ))}
        </div>

        <div className="mt-8 flex justify-end gap-3 border-t pt-6">
          <Button type="reset" variant="outline" className="h-10 rounded-lg px-5">
            Reset
          </Button>
          <Button
            type="submit"
            disabled={saving}
            className="h-10 rounded-lg px-6 font-semibold shadow-md shadow-brand-500/30 transition-all hover:-translate-y-0.5"
          >
            {saving ? <Loader2 className="animate-spin" /> : <Save />}
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
      <Toast message={toast} onClose={closeToast} />
    </AccountLayout>
  );
};

export default User;
