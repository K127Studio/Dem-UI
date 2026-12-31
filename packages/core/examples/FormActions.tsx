import { useState } from "react";
import { Form, FormActions, FormCard, FormSectionHeading, Input, ToggleRow } from "@dem-ui/core";

// With a server action, FormActions shows the pending state by itself. Give each field a `name`.
export function BeerForm({ save }: { save: (data: FormData) => Promise<void> }) {
  const [isPublished, setIsPublished] = useState(false);
  return (
    <Form action={save}>
      <FormCard>
        <FormSectionHeading title="Beer" />
        <Input label="Name" name="name" required />
        <ToggleRow title="Published" name="isPublished" checked={isPublished} onChange={setIsPublished} />
      </FormCard>
      <FormActions backHref="/admin/beers" />
    </Form>
  );
}
