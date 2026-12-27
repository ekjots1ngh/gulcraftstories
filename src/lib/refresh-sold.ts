import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { SOLD_TAG } from "./sold";

/**
 * Throw away the saved copies of the pages so the next visitor sees what has
 * really sold. Without this a quiet site keeps showing its last saved copy to
 * the first person who comes back. Call from route handlers only.
 */
export function refreshSoldPages() {
  revalidateTag(SOLD_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}
