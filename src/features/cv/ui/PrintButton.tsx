"use client";

import { Button } from "@/shared/ui/Button";
import Icon from "@/shared/ui/Icon";

export function PrintButton() {
  return <Button variant="secondary" onClick={() => window.print()}><Icon name="document" size={17} /> Печать</Button>;
}
