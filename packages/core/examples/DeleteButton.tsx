import { DeleteButton } from "@dem-ui/core";

// The confirmation dialog, the loading state and the error message are built in.
export function DeleteBeer({ deleteBeer, onDeleted }: { deleteBeer: () => Promise<void>; onDeleted: () => void }) {
  return (
    <DeleteButton title="Delete beer" question="Delete this beer?" detail="This cannot be undone." onDelete={deleteBeer} onDeleted={onDeleted}>
      Delete
    </DeleteButton>
  );
}
