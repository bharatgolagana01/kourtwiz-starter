// src/pages/UsersPage.tsx
import React, { useMemo, useState } from "react";
import "./users.css";

type MembershipTier = "Silver" | "Golden" | "Platinum";

interface UserRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  task: string;
  address: string;
  city: string;
  membership: MembershipTier;
}

const MOCK_USERS: UserRow[] = [
  {
    id: 1,
    name: "Aarav",
    email: "aarav@gmail.com",
    phone: "+91 9779715064",
    role: "Member",
    task: "-",
    address: "126, Main Street",
    city: "Hyderabad",
    membership: "Silver",
  },
  {
    id: 2,
    name: "Santosh",
    email: "santosh@gmail.com",
    phone: "+91 9776915064",
    role: "Member",
    task: "-",
    address: "126, Main Street",
    city: "Mumbai",
    membership: "Silver",
  },
  {
    id: 3,
    name: "Harshit",
    email: "harshit@gmail.com",
    phone: "+91 9889775064",
    role: "Member",
    task: "-",
    address: "126, Main Street",
    city: "Hyderabad",
    membership: "Golden",
  },
  {
    id: 4,
    name: "Neethu",
    email: "neethu@gmail.com",
    phone: "+91 9499715064",
    role: "Member",
    task: "-",
    address: "126, Main Street",
    city: "Hyderabad",
    membership: "Silver",
  },
  {
    id: 5,
    name: "Lily",
    email: "lily@gmail.com",
    phone: "+91 9898838198",
    role: "Member",
    task: "-",
    address: "0752, RR Complex",
    city: "Delhi",
    membership: "Platinum",
  },
];

interface AddUserFormState {
  name: string;
  email: string;
  phone: string;
  dob: string;
  skillLevel: string;
  preferredTime: string;
  gender: string;
  zipCode: string;
  address: string;
}

const emptyForm: AddUserFormState = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  skillLevel: "",
  preferredTime: "",
  gender: "",
  zipCode: "",
  address: "",
};

type ZipLookupResponse = {
  addressLine?: string;
  // extend later with city/state if you want
};

export const UsersPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [showEmailSent, setShowEmailSent] = useState(false);
  const [form, setForm] = useState<AddUserFormState>(emptyForm);

  const [zipError, setZipError] = useState<string | null>(null);
  const [zipLoading, setZipLoading] = useState(false);

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return MOCK_USERS;
    return MOCK_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q)
    );
  }, [search]);

  const handleOpenAdd = () => {
    setForm(emptyForm);
    setZipError(null);
    setIsAddOpen(true);
  };

  const handleCloseAdd = () => {
    setIsAddOpen(false);
  };

  const handleChange =
    (field: keyof AddUserFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call real API to create user
    setIsAddOpen(false);
    setShowEmailSent(true);
  };

  const handleCloseEmailSent = () => {
    setShowEmailSent(false);
  };

  const handleZipBlur = async () => {
    if (!form.zipCode) return;

    try {
      setZipError(null);
      setZipLoading(true);

      // 🔁 replace with your real backend route
      const res = await fetch(
        `/api/location/lookup?zip=${encodeURIComponent(form.zipCode)}`
      );

      if (!res.ok) {
        throw new Error("Zip lookup failed");
      }

      const data = (await res.json()) as ZipLookupResponse;

      setForm((prev) => ({
        ...prev,
        // only overwrite if address empty, or you can always override
        address: prev.address || data.addressLine || "",
      }));
    } catch (error) {
      setZipError("Could not fetch details for this zip code.");
    } finally {
      setZipLoading(false);
    }
  };

  return (
    <>
      <section className="users-page">
        <div className="users-header">
          <h1>View Users List</h1>
          <div className="users-header-actions">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="add-user-btn" onClick={handleOpenAdd}>
              + Add User
            </button>
          </div>
        </div>

        <div className="users-table-card">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Role</th>
                <th>Task</th>
                <th>Address</th>
                <th>City</th>
                <th>Membership</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.role}</td>
                  <td>{u.task}</td>
                  <td>{u.address}</td>
                  <td>{u.city}</td>
                  <td>{u.membership}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Right-side Add User panel */}
      {isAddOpen && (
        <>
          <div
            className="overlay-backdrop"
            onClick={handleCloseAdd}
            aria-hidden="true"
          />
          <aside className="add-user-panel">
            <header className="add-user-panel-header">
              <button
                type="button"
                className="back-icon-btn"
                onClick={handleCloseAdd}
              >
                ←
              </button>
              <h2>Add User</h2>
            </header>

            <form className="add-user-form" onSubmit={handleContinue}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange("name")}
                  />
                </div>

                <div className="form-field">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange("email")}
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98988 39198"
                    value={form.phone}
                    onChange={handleChange("phone")}
                  />
                </div>

                <div className="form-field">
                  <label>DOB</label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={handleChange("dob")}
                  />
                </div>

                <div className="form-field">
                  <label>Skill Level</label>
                  <select
                    value={form.skillLevel}
                    onChange={handleChange("skillLevel")}
                  >
                    <option value="">Select your skill level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Preferred Time</label>
                  <input
                    type="time"
                    value={form.preferredTime}
                    onChange={handleChange("preferredTime")}
                  />
                </div>

                <div className="form-field">
                  <label>Gender</label>
                  <select
                    value={form.gender}
                    onChange={handleChange("gender")}
                  >
                    <option value="">Select type</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Zip Code */}
                <div className="form-field">
                  <label>
                    Zip Code{" "}
                    {zipLoading && (
                      <span className="zip-loading">Looking up…</span>
                    )}
                  </label>
                  <input
                    type="text"
                    placeholder="Enter zip / pincode"
                    value={form.zipCode}
                    onChange={handleChange("zipCode")}
                    onBlur={handleZipBlur}
                  />
                  {zipError && (
                    <small className="field-error">{zipError}</small>
                  )}
                </div>

                {/* Address */}
                <div className="form-field">
                  <label>Address</label>
                  <input
                    type="text"
                    placeholder="Flat, Street, Area…"
                    value={form.address}
                    onChange={handleChange("address")}
                  />
                </div>
              </div>

              <div className="add-user-panel-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCloseAdd}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Continue
                </button>
              </div>
            </form>
          </aside>
        </>
      )}

      {/* Email Sent Successfully modal */}
      {showEmailSent && (
        <div className="overlay-backdrop">
          <div className="email-success-modal">
            <button
              className="modal-close-btn"
              type="button"
              onClick={handleCloseEmailSent}
            >
              ✕
            </button>
            <h3>Email Sent Successfully</h3>
            <p>
              Email has been successfully sent to your account. Please check it.
            </p>
            <div className="email-illustration">📧</div>
            <button
              type="button"
              className="btn-primary modal-ok-btn"
              onClick={handleCloseEmailSent}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};
