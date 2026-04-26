import ResetPassword from "./reset-password";

interface pageProps {
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page(props: pageProps) {
  const { token } = await getSearchParams(props);
  return <ResetPassword token={token} />;
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const token = params["token"] || "";
  return { token };
};
