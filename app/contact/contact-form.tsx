"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  budget: "",
  projectDescription: "",
};

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState(initialForm);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[e.target.name];
        return next;
      });
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.service.trim()) nextErrors.service = "Please choose a service.";
    if (!form.preferredDate) nextErrors.preferredDate = "Please choose a preferred date.";
    if (!form.preferredTime) nextErrors.preferredTime = "Please choose a preferred time.";
    if (!form.budget) nextErrors.budget = "Please select a budget range.";
    if (!form.projectDescription.trim()) {
      nextErrors.projectDescription = "Please describe your project so I can prepare a good proposal.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Consultation request received — I’ll reply within one business day.");
    setForm(initialForm);
    setErrors({});
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitted && (
        <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm">
          <p className="font-medium text-foreground">Consultation request received.</p>
          <p className="mt-1 text-muted-foreground">
            Thank you for reaching out. I’ll review your details and follow up with a thoughtful next step.
          </p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
            Full name
          </label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="Godwin Laroco"
            value={form.fullName}
            onChange={handleChange}
            className={errors.fullName ? "border-red-500" : undefined}
          />
          {errors.fullName && <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@business.com"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "border-red-500" : undefined}
          />
          {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Phone number
          </label>
          <Input
            id="phone"
            name="phone"
            placeholder="+63 917 123 4567"
            value={form.phone}
            onChange={handleChange}
            className={errors.phone ? "border-red-500" : undefined}
          />
          {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="businessName" className="mb-2 block text-sm font-medium">
            Business name <span className="text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="businessName"
            name="businessName"
            placeholder="Your business name"
            value={form.businessName}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="service" className="mb-2 block text-sm font-medium">
            Service needed
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ${errors.service ? "border-red-500" : ""}`}
          >
            <option value="">Select a service</option>
            <option value="website">Website development</option>
            <option value="booking">Booking system</option>
            <option value="inventory">Inventory system</option>
            <option value="ordering">Ordering system</option>
            <option value="pos">POS system</option>
            <option value="business-management">Business management system</option>
            <option value="custom">Custom software</option>
          </select>
          {errors.service && <p className="mt-2 text-sm text-red-500">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="budget" className="mb-2 block text-sm font-medium">
            Budget range
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className={`flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ${errors.budget ? "border-red-500" : ""}`}
          >
            <option value="">Select a range</option>
            <option value="starter">₱8,000 – ₱15,000</option>
            <option value="business">₱18,000 – ₱35,000</option>
            <option value="custom">₱35,000+</option>
          </select>
          {errors.budget && <p className="mt-2 text-sm text-red-500">{errors.budget}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="preferredDate" className="mb-2 block text-sm font-medium">
            Preferred date
          </label>
          <Input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={handleChange}
            className={errors.preferredDate ? "border-red-500" : undefined}
          />
          {errors.preferredDate && <p className="mt-2 text-sm text-red-500">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor="preferredTime" className="mb-2 block text-sm font-medium">
            Preferred time
          </label>
          <Input
            id="preferredTime"
            name="preferredTime"
            type="time"
            value={form.preferredTime}
            onChange={handleChange}
            className={errors.preferredTime ? "border-red-500" : undefined}
          />
          {errors.preferredTime && <p className="mt-2 text-sm text-red-500">{errors.preferredTime}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="projectDescription" className="mb-2 block text-sm font-medium">
          Project description
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          placeholder="Tell me about your business, the workflow you want to improve, and the goals for the system."
          value={form.projectDescription}
          onChange={handleChange}
          rows={6}
          className={`flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ${errors.projectDescription ? "border-red-500" : ""}`}
        />
        {errors.projectDescription && <p className="mt-2 text-sm text-red-500">{errors.projectDescription}</p>}
      </div>

      <Button type="submit" size="lg" disabled={loading} magnetic className="w-full sm:w-auto">
        {loading ? "Sending request..." : "Request consultation"}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
