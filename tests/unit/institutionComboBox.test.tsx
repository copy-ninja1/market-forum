import { renderWithProviders, screen } from "@/test/test-utils";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { InstitutionComboBox } from "@/components/ui/InstitutionComboBox";
import {
  NIGERIAN_INSTITUTIONS,
  isNigerianInstitution,
} from "@/constants/institution.constants";
import { signUpSchema } from "@/features/auth/schemas/authSchemas";

function ControlledComboBox({ onChange }: { readonly onChange: (value: string) => void }) {
  const [value, setValue] = useState("");
  return (
    <InstitutionComboBox
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

describe("Nigerian institutions", () => {
  it("lists federal and state universities and polytechnics without duplicates", () => {
    expect(NIGERIAN_INSTITUTIONS.length).toBe(239);
    expect(new Set(NIGERIAN_INSTITUTIONS.map((item) => item.name)).size).toBe(
      NIGERIAN_INSTITUTIONS.length,
    );
    expect(NIGERIAN_INSTITUTIONS.some((item) => item.ownership === "Federal")).toBe(true);
    expect(NIGERIAN_INSTITUTIONS.some((item) => item.ownership === "State")).toBe(true);
    expect(isNigerianInstitution("University of Lagos")).toBe(true);
    expect(isNigerianInstitution("Lagos State University, Ojo")).toBe(true);
    expect(isNigerianInstitution("Yaba College of Technology, Yaba")).toBe(true);
    expect(isNigerianInstitution("Kaduna Polytechnic, Kaduna")).toBe(true);
    expect(isNigerianInstitution("Unknown Campus")).toBe(false);
  });

  it("requires a recognised institution on sign-up", () => {
    const baseInput = {
      email: "ada@campus.edu",
      password: "secret1",
      displayName: "Ada Okafor",
    };
    expect(
      signUpSchema.safeParse({ ...baseInput, institution: "University of Lagos" }).success,
    ).toBe(true);
    expect(
      signUpSchema.safeParse({ ...baseInput, institution: "Unknown Campus" }).success,
    ).toBe(false);
  });

  it("filters institutions as the user types and selects a match", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithProviders(<ControlledComboBox onChange={onChange} />);

    const input = screen.getByRole("combobox", { name: /institution/i });
    await user.type(input, "Lagos State");

    const option = await screen.findByRole("option", { name: /Lagos State University, Ojo/i });
    expect(option).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Ahmadu Bello University/i })).toBeNull();

    await user.click(option);
    expect(onChange).toHaveBeenCalledWith("Lagos State University, Ojo");
  });
});
