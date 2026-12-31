import { useState } from "react";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "@dem-ui/core";

export function TermsDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Read the terms</Button>
      <Modal isOpen={isOpen} onClose={close} size="lg">
        <ModalHeader>Terms</ModalHeader>
        <ModalBody>The text of the terms.</ModalBody>
        <ModalFooter>
          <Button onClick={close}>Close</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
