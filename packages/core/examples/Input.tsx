import { useState } from "react";
import { Input, Textarea } from "@dem-ui/core";

export function ProfileFields() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  return (
    <>
      <Input label="Name" name="name" required value={name} onChange={setName} error={name ? undefined : "Required"} />
      <Textarea label="Bio" name="bio" rows={3} value={bio} onChange={setBio} />
    </>
  );
}
