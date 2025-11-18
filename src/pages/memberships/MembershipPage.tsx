import React, { useState } from "react";
import "./MembershipPage.css";

type BillingPeriod = "Monthly" | "Yearly";

interface MembershipPlan {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  billingPeriod: BillingPeriod;
  features: string[];
  theme: "silver" | "gold" | "platinum";
}

const INITIAL_PLANS: MembershipPlan[] = [
  {
    id: 1,
    name: "Silver",
    subtitle: "Startup Plan",
    price: 50,
    billingPeriod: "Monthly",
    features: [
      "Discounted booking fees",
      "Basic support",
      "Access to regular courts",
    ],
    theme: "silver",
  },
  {
    id: 2,
    name: "Golden",
    subtitle: "Enhanced Plan",
    price: 100,
    billingPeriod: "Monthly",
    features: [
      "Priority bookings",
      "Early access to events",
      "Moderate discounts",
      "Exclusive offers",
    ],
    theme: "gold",
  },
  {
    id: 3,
    name: "Platinum",
    subtitle: "Professional Plan",
    price: 150,
    billingPeriod: "Monthly",
    features: [
      "VIP priority bookings",
      "Premium discounts",
      "Event invitations",
      "Dedicated support",
    ],
    theme: "platinum",
  },
];

interface MembershipFormState {
  name: string;
  subtitle: string;
  price: string;
  billingPeriod: BillingPeriod;
  access: string;
  courtRentalPrice: string;
  openPlayPrice: string;
  advancedBookingPeriod: string;
  description: string;
}

const emptyForm: MembershipFormState = {
  name: "",
  subtitle: "",
  price: "",
  billingPeriod: "Monthly",
  access: "",
  courtRentalPrice: "",
  openPlayPrice: "",
  advancedBookingPeriod: "",
  description: "",
};

export const MembershipsPage: React.FC = () => {
  const [plans, setPlans] = useState<MembershipPlan[]>(INITIAL_PLANS);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form, setForm] = useState<MembershipFormState>(emptyForm);

  const handleOpenAdd = () => {
    setForm(emptyForm);
    setIsAddOpen(true);
  };

  const handleCloseAdd = () => {
    setIsAddOpen(false);
  };

  const handleFormChange =
    (field: keyof MembershipFormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.price) {
      // basic validation – you can replace with proper error UI
      return;
    }

    const newPlan: MembershipPlan = {
      id: plans.length + 1,
      name: form.name,
      subtitle: form.subtitle || "Custom Plan",
      price: Number(form.price),
      billingPeriod: form.billingPeriod,
      features: [
        form.description || "Custom membership benefits",
        form.access && `Access: ${form.access}`,
        form.courtRentalPrice && `Court rental: ${form.courtRentalPrice}`,
        form.openPlayPrice && `Open play: ${form.openPlayPrice}`,
        form.advancedBookingPeriod &&
          `Advance booking: ${form.advancedBookingPeriod}`,
      ].filter(Boolean) as string[],
      theme: "silver", // default; you can add a selector later
    };

    setPlans((prev) => [...prev, newPlan]);
    setIsAddOpen(false);
  };

  const handleChoosePlan = (plan: MembershipPlan) => {
    // stub – integrate with checkout / selection flow later
    // eslint-disable-next-line no-console
    console.log("Selected plan:", plan);
  };

  return (
    <>
      <section className="memberships-page">
        <div className="memberships-header">
          <h1>Your Club Memberships</h1>

          <button className="add-membership-btn" onClick={handleOpenAdd}>
            + Add Membership
          </button>
        </div>

        <div className="membership-cards-row">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`membership-card membership-card--${plan.theme}`}
            >
              <div className="membership-card-header">
                <div>
                  <h2>{plan.name}</h2>
                  <p className="membership-subtitle">{plan.subtitle}</p>
                </div>
                <div className="membership-crown">♕</div>
              </div>

              <div className="membership-price-row">
                <span className="membership-price">${plan.price}</span>
                <span className="membership-period">
                  {plan.billingPeriod.toUpperCase()}
                </span>
              </div>

              <ul className="membership-features">
                {plan.features.map((feat, idx) => (
                  <li key={idx}>
                    <span className="feature-check">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                className="choose-plan-btn"
                onClick={() => handleChoosePlan(plan)}
              >
                Choose Plan
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Add Membership modal */}
      {isAddOpen && (
        <div className="overlay-backdrop">
          <div className="membership-modal">
            <header className="membership-modal-header">
              <button
                type="button"
                className="back-icon-btn"
                onClick={handleCloseAdd}
              >
                ←
              </button>
              <h2>Add Membership Plans</h2>
            </header>

            <form className="membership-modal-form" onSubmit={handleSubmit}>
              <div className="membership-modal-grid">
                <div className="form-field">
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Enter plan name"
                    value={form.name}
                    onChange={handleFormChange("name")}
                  />
                </div>

                <div className="form-field">
                  <label>Price</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Enter price"
                    value={form.price}
                    onChange={handleFormChange("price")}
                  />
                </div>

                <div className="form-field">
                  <label>Subtitle</label>
                  <input
                    type="text"
                    placeholder="Startup / Enhanced / Pro…"
                    value={form.subtitle}
                    onChange={handleFormChange("subtitle")}
                  />
                </div>

                <div className="form-field">
                  <label>Billing Period</label>
                  <select
                    value={form.billingPeriod}
                    onChange={handleFormChange("billingPeriod")}
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>

                <div className="form-field form-field-full">
                  <label>Description</label>
                  <textarea
                    rows={3}
                    placeholder="Enter description"
                    value={form.description}
                    onChange={handleFormChange("description")}
                  />
                </div>

                <div className="form-field">
                  <label>Access</label>
                  <select
                    value={form.access}
                    onChange={handleFormChange("access")}
                  >
                    <option value="">Select anyone</option>
                    <option value="Anyone">Anyone</option>
                    <option value="Members only">Members only</option>
                    <option value="Premium members">Premium members</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Court Rental Price</label>
                  <input
                    type="text"
                    placeholder="Select price"
                    value={form.courtRentalPrice}
                    onChange={handleFormChange("courtRentalPrice")}
                  />
                </div>

                <div className="form-field">
                  <label>Open Play Price</label>
                  <input
                    type="text"
                    placeholder="Enter price"
                    value={form.openPlayPrice}
                    onChange={handleFormChange("openPlayPrice")}
                  />
                </div>

                <div className="form-field">
                  <label>Advanced Booking Period</label>
                  <select
                    value={form.advancedBookingPeriod}
                    onChange={handleFormChange("advancedBookingPeriod")}
                  >
                    <option value="">Select period</option>
                    <option value="7 days">7 days</option>
                    <option value="14 days">14 days</option>
                    <option value="30 days">30 days</option>
                  </select>
                </div>
              </div>

              <div className="membership-modal-footer">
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
          </div>
        </div>
      )}
    </>
  );
};
