import { LoginView } from "@/screens/auth";

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Page({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return <LoginView error={getSearchParam(params.error)} />;
}
