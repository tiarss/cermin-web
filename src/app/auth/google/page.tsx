import { redirect } from "next/navigation";
import { getOAuthStartUrl } from "@/services/auth/oauth";

export default function Page() {
  redirect(getOAuthStartUrl("google"));
}
