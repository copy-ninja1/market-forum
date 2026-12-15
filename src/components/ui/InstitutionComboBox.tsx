import {
  ComboBox,
  Description,
  FieldError,
  Input,
  Label,
  ListBox,
} from "@heroui/react";
import { NIGERIAN_INSTITUTIONS } from "@/constants/institution.constants";

type InstitutionComboBoxProps = {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly error?: string;
  readonly isDisabled?: boolean;
  readonly isRequired?: boolean;
  readonly label?: string;
  readonly description?: string;
  readonly placeholder?: string;
};

export function InstitutionComboBox({
  value,
  onChange,
  error,
  isDisabled = false,
  isRequired = false,
  label = "Institution",
  description = "Search for your university, polytechnic, or college in Nigeria.",
  placeholder = "Search institutions in Nigeria",
}: InstitutionComboBoxProps) {
  return (
    <ComboBox
      fullWidth
      allowsEmptyCollection
      isDisabled={isDisabled}
      isInvalid={Boolean(error)}
      isRequired={isRequired}
      selectedKey={value || null}
      onSelectionChange={(key) => onChange(key === null ? "" : String(key))}
    >
      <Label>{label}</Label>
      <ComboBox.InputGroup>
        <Input placeholder={placeholder} />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox
          renderEmptyState={() => (
            <p className="px-3 py-4 text-sm text-campus-ink/60">
              No institution found. Try a different search.
            </p>
          )}
        >
          {NIGERIAN_INSTITUTIONS.map((institution) => (
            <ListBox.Item
              key={institution.name}
              id={institution.name}
              textValue={institution.name}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span>{institution.name}</span>
                <span className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-campus-ink/50">
                  {institution.ownership}
                </span>
              </span>
            </ListBox.Item>
          ))}
        </ListBox>
      </ComboBox.Popover>
      {description ? (
        <Description className="text-sm text-campus-ink/60">{description}</Description>
      ) : null}
      {error ? <FieldError>{error}</FieldError> : null}
    </ComboBox>
  );
}
